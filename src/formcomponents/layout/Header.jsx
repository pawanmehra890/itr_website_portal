"use client"

export default function Header({ title, subtitle }) {
  return (
    <div className="text-center mb-8">
      <h1 className="text-3xl font-bold textblue mb-2">KUSASO SOFTWARE SOLUTION PVT. LTD.</h1>
      <p className="text-gray-600">{title}</p>
      {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
    </div>
  )
}

