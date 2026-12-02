function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-4 mt-5">
      <h5 className="text-white">Kape Mundo</h5>
      <p>Celebrating Philippine Coffee</p>
      <p className="mb-0">
        © {new Date().getFullYear()} Kape Mundo. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer