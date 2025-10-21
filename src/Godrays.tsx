export const Godrays = ({
    settings,
    ...props
}: {
    settings: {
        color: string
        intensity: number
        distance: number
        decay: number
        density: number
    }
}) => {
  return (
    <mesh {...props}>
      <cylinderGeometry args={[1, 1, 10]} />
    </mesh>
  )
}