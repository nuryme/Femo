import 'keen-slider/keen-slider.min.css'
import { useKeenSlider } from 'keen-slider/react'
import { useState } from 'react'

function Banner() {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [loaded, setLoaded] = useState(false)
    const [sliderRef, instanceRef] = useKeenSlider({
        initial: 0,
        slideChanged(slider) {
            setCurrentSlide(slider.track.details.rel)
        },
        created() {
            setLoaded(true)
        },
        loop: true,
    })

    return (
        <>
            <div className="navigation-wrapper">
                <div ref={sliderRef} className="keen-slider">
                    <div className="keen-slider__slide ">
                        <div className='w-full h-[calc(100vh-140px)]'>
                            <img className='object-cover w-full h-[calc(100vh-140px)]' src="https://demo.fieldthemes.com/fami/modules/ftcslideshow/images/slider13-846.jpg" alt="" />
                        </div>
                        <div className='absolute top-1/2 right-[16%] transform -translate-x-[16%] -translate-y-1/2 text-right'>
                            <h3 className='uppercase'>gallery 2025</h3>
                            <h1 className='uppercase font-bold mb-6 '>fami organig store</h1>
                            <p className='text-base lg:w-[600px] mb-8'>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour.</p>
                            <button className='primaryBtn'>Shop Now !</button>
                        </div>
                    </div>
                    <div className="keen-slider__slide ">
                        <div className='w-full h-[calc(100vh-140px)]'>
                            <img className='object-cover w-full h-[calc(100vh-140px)]' src="https://demo.fieldthemes.com/fami/modules/ftcslideshow/images/slider11-934.jpg" alt="" />
                        </div>
                        <div className='absolute top-1/2 left-[30%] transform -translate-x-[30%] -translate-y-1/2 text-left'>
                            <h3 className='uppercase'>gallery 2025</h3>
                            <h1 className='uppercase font-bold mb-6'>fami organig store</h1>
                            <p className='text-base lg:w-[600px] mb-8'>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour.</p>
                            <button className='primaryBtn'>Shop Now !</button>
                        </div>
                    </div>
                    <div className="keen-slider__slide ">
                        <div className='w-full h-[calc(100vh-140px)]'>
                            <img className='object-cover w-full h-[calc(100vh-140px)]' src="https://demo.fieldthemes.com/fami/modules/ftcslideshow/images/slider12-100.jpg" alt="" />
                        </div>
                        <div className='absolute top-1/2 right-[16%] transform -translate-x-[16%] -translate-y-1/2 text-right'>
                            <h3 className='uppercase'>gallery 2025</h3>
                            <h1 className='uppercase font-bold mb-6'>fami organig store</h1>
                            <p className='text-base lg:w-[600px] mb-8'>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour.</p>
                            <button className='primaryBtn'>Shop Now !</button>
                        </div>
                    </div>
                </div>
                {loaded && instanceRef.current && (
                    <>
                        <Arrow
                            left
                            onClick={(e) =>
                                e.stopPropagation() || instanceRef.current?.prev()
                            }
                            disabled={currentSlide === 0}
                        />

                        <Arrow
                            onClick={(e) =>
                                e.stopPropagation() || instanceRef.current?.next()
                            }
                        />
                    </>
                )}
            </div>
            {loaded && instanceRef.current && (
                <div className="dots">
                    {[
                        ...Array(instanceRef.current.track.details.slides.length).keys(),
                    ].map((idx) => {
                        return (
                            <button
                                key={idx}
                                onClick={() => {
                                    instanceRef.current?.moveToIdx(idx)
                                }}
                                className={"dot" + (currentSlide === idx ? " active" : "")}
                            ></button>
                        )
                    })}
                </div>
            )}
        </>
    )
}

export default Banner

function Arrow(props) {
    const disabled = props.disabled ? " arrow--disabled" : ""
    return (
        <svg
            onClick={props.onClick}
            className={`arrow ${props.left ? "arrow--left" : "arrow--right"
                } ${disabled}`}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
        >
            {props.left && (
                <path d="M16.67 0l2.83 2.829-9.339 9.175 9.339 9.167-2.83 2.829-12.17-11.996z" />
            )}
            {!props.left && (
                <path d="M5 3l3.057-3 11.943 12-11.943 12-3.057-3 9-9z" />
            )}
        </svg>
    )
}
