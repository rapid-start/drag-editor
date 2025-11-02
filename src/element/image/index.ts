import mergeConfig from "../mergeConfig"

export default (newValue?: any) => {
    return mergeConfig({
        __sort__: ["src", "width", "top"],
        __type__: "image",
        src: {
            name: "地址",
            type: "string",
            value: "../1.jpeg"
        },
        width: {
            name: "宽度",
            type: "number",
            value: 355
        },
        top: {
            name: "上边距",
            type: "number",
            value: 10
        }
    }, newValue)
}