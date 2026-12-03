import type { ApiPost } from '../types/apiPost';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

function isApiPost(value: unknown): value is ApiPost {
  if (
    typeof value !== 'object' ||
    value === null ||
    !('userId' in value) ||
    !('id' in value) ||
    !('title' in value) ||
    !('body' in value)
  ) {
    return false;
  }

  return (
    typeof value.userId === 'number' &&
    Number.isInteger(value.userId) &&
    typeof value.id === 'number' &&
    Number.isInteger(value.id) &&
    typeof value.title === 'string' &&
    typeof value.body === 'string'
  );
}

export async function getAnnouncements(signal?: AbortSignal): Promise<ApiPost[]> {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Unexpected API response format.');
  }

  const posts = data.filter(isApiPost);
  if (posts.length !== data.length) {
    throw new Error('Unexpected API response format.');
  }

  return posts;
}
