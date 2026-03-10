import Image from "next/image"

export default function Logo({ size = 60 }) {
    return (
        <Image
            src="/image/logo.png"
            width={size}
            height={size}
        />
    )
}