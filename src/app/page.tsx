import React from 'react'

const page = () => {
  return (
    <div>
      <figure className="relative min-h-screen w-full bg-[url('/im10.jfif')] bg-cover bg-center bg-no-repeat flex items-center justify-center">
  <img className="size-80 rounded-full" src="/riffat-ismail.jpeg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-2xl text-yellow-500 font-medium">
        Driven by a deep passion for innovation, I am wholly devoted to mastering artificial intelligence to build intelligent web applications and responsive chatbots
      </p>
    </blockquote>
    <figcaption className="font-bold">
      <div className="text-sky-500">
        Riffat Ismail
      </div>
      <div className="text-slate-400">
        AI Engineer, PAIB.
      </div>
    </figcaption>
  </div>
</figure>
    </div>
  )
}

export default page