export default async () => {
  return new Response("أهلاً من السيرفر بتاعك", {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
};
