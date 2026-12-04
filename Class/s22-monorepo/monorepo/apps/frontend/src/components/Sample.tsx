import { useState, useEffect } from 'react';

const HelloComponent = ({ message, alertStyle = 'bg-transparent' }: { message: string, alertStyle?: string }) => {
    return (<div className={alertStyle}> <p>{message}</p> </div>);
}

const Sample = () => {
    const [index, setIndex] = useState<number>(0);
    const [guardian, setGuardian] = useState<number>(0);

    // every time index changes, this useEffect will be called
    useEffect(() => {
        if(index > 5)
            console.log(`New index: ${index}`);
    }, [index]);

    useEffect(() => {
        console.log(`New guardian: ${guardian}`);
    }, [guardian]);

    useEffect(() => {
        if(index === guardian)
            console.log(`Me too`);
    }, [index, guardian]);

    const onClickButton = () => {
        setIndex(index + 1);
        console.log(index);
    }
    const onClickButton2 = () => {
        setGuardian(guardian + 1);
        //console.log(index);
    }
    if (index === 3) throw new Error('Error thrown at index 3');
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <HelloComponent message={`Hello world ${index}`} />
            <button className="btn btn-sm" onClick={onClickButton}> Click me {index % 2 === 0 ? 'Even' : 'Odd'} </button>
            {index % 10 === 0 && <HelloComponent message={`Gotcha`} />}
            {index % 10 === 0 ? <HelloComponent message={`Gotcha`} /> : <HelloComponent message={`Not Gotcha`} />}
        </div>
    );
}

export default Sample;