export default {
  fetch(request) {
    return new Response(request.method === 'HEAD' ? null : 'Gone', {
      status: 410,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  },
};
