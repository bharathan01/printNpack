interface ConnectorProps {
    direction: "left" | "right";
}

export function Connector({
    direction,
}: ConnectorProps) {
    const arrowRight = direction === "right";

    return (
        <div className="relative h-px w-full bg-brand-border">
            <span
                className={`
                    absolute
                    top-1/2
                    -translate-y-1/2
                    text-brand-muted-green

                    ${
                        arrowRight
                            ? "right-0"
                            : "left-0"
                    }
                `}
            >
                {/* {arrowRight ? "→" : "←"} */}
            </span>
        </div>
    );
}