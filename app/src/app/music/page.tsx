export default function MusicPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Musique chrétienne</h1>
      <p className="text-sm text-neutral-600 dark:text-neutral-300">Écoutez quelques chants populaires.</p>

      <div className="grid gap-4">
        <div className="rounded-md border p-4 dark:border-neutral-800">
          <h2 className="font-medium mb-2">Hillsong - What A Beautiful Name</h2>
          <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/nQWFzMvCfLE" title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </div>
        <div className="rounded-md border p-4 dark:border-neutral-800">
          <h2 className="font-medium mb-2">Don Moen - Give Thanks</h2>
          <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/L3XiZfLhZAY" title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </div>
      </div>
    </div>
  );
}
