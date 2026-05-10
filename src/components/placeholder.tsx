import type { ComponentProps } from "react";

export const Placeholder = ({ ...props }: ComponentProps<"mesh">) => {
  return (
    <mesh {...props}>
      <boxGeometry args={[1, 1, 1, 2, 2, 2]} />
      <meshBasicMaterial color="red" wireframe />
    </mesh>
  );
};
