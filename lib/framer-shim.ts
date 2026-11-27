// Tiny stand-ins for the few `framer` exports our components used.
// Property controls only mattered inside the Framer editor, so they are no-ops here.

export const addPropertyControls = (_component: unknown, _controls: unknown) => {}

export const ControlType = new Proxy({} as Record<string, string>, {
    get: (_target, key) => String(key),
})

export const RenderTarget = {
    canvas: "canvas",
    preview: "preview",
    current: () => "preview",
}
