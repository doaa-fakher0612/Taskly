import { Outlet } from 'react-router-dom'
import Header from './Header'

export default function MainLayout() {
  return (
    <>
      <Header />
      <main  className=" bg-background-default ">
        <Outlet  />
      </main>
    </>
  )
}