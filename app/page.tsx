import Button from '@/app/components/ui/Button'
import { clsx } from "clsx";

function HomePage() {

  const value = 17;

  return (
    <div>

      <Button className={
      clsx({
        "bg-green-500 hover:bg-green-600": value > 10,
        "bg-yellow-500 hover:bg-yellow-600": value === 10,
        "bg-blue-500 hover:bg-blue-600": value < 10,

      })}
      >
        Click me
      </Button>
    </div>
  )
}

export default HomePage
