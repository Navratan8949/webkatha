type DataType = {
    id: number
    title: string,
    img: string,
    description: string,
    icon: string
}[]

export const workProcessData: DataType = [
    {
        id: 1,
        title: "Quality and Expertise",
        img: "/images/shapes/workprocess-shape1.png",
        icon: "ri-shake-hands-line",
        description: "We focus on our commitment to provide our customers with the best experience, & high quality services.",
    },
    {
        id: 2,
        title: "Innovation and Technology",
        img: "/images/shapes/workprocess-shape2.png",
        icon: "ri-global-fill",
        description: "We insist latest cutting-edge technology, innovations, or advanced features that make our service stand out ",
    },
    {
        id: 3,
        title: "Transparency",
        img: "/images/shapes/workprocess-shape1.png",
        icon: "ri-stack-line",
        description: "We value open and honest communication, providing regular updates and progress reports",
    },
]