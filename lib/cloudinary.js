export async function search(options = {}) {
  const params = {
    ...options,
  };

  if (options.nextCursor) {
    params.next_cursor = options.nextCursor;
    delete params.nextCursor;
  }
  const paramString = Object.keys(params)
    .map((key) => `${key}=${encodeURIComponent(params[key])}`)
    .join('&');
  const results = await fetch(
    `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/resources/search?${paramString}`,
    {
      headers: {
        Authorization: `Basic ${Buffer.from(
          process.env.CLOUDINARY_API_KEY +
            ':' +
            process.env.CLOUDINARY_API_SECRET
        ).toString('base64')}`,
      },
    }
  ).then((r) => r.json());

  return results;
}

export async function searchAll(options = {}) {
  const allResources = [];
  let nextCursor;

  do {
    const results = await search({
      ...options,
      max_results: 500,
      ...(nextCursor ? { nextCursor } : {}),
    });

    if (Array.isArray(results.resources)) {
      allResources.push(...results.resources);
    }
    nextCursor = results.next_cursor;
  } while (nextCursor);

  return allResources;
}

function optimizeCloudinaryUrl(url) {
  if (!url || !url.includes('/upload/') || url.includes('/upload/f_auto')) {
    return url;
  }
  return url.replace('/upload/', '/upload/f_auto,q_auto,w_1200,c_limit/');
}

export function mapImageResources(resources) {
  return resources.map((resource) => {
    const { width, height, filename, folder } = resource;

    return {
      id: resource.asset_id,
      title: resource.public_id,
      image: optimizeCloudinaryUrl(resource.secure_url),
      width,
      height,
      filename,
      folder,
    };
  });
}

export async function getFolders(options = {}) {
  const params = {
    options,
  };

  if (options.nextCursor) {
    params.next_cursor = options.nextCursor;
    delete params.nextCursor;
  }

  const results = await fetch(
    `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/folders/${options}`,
    {
      headers: {
        Authorization: `Basic ${Buffer.from(
          process.env.CLOUDINARY_API_KEY +
            ':' +
            process.env.CLOUDINARY_API_SECRET
        ).toString('base64')}`,
      },
    }
  ).then((r) => r.json());
  return results;
}
