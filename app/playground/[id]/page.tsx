"use client"
import { useParams } from "next/navigation";
import { getPlaygroundById } from "@/modules/playground/actions";
import { useEffect, useState } from "react";
export default function PlaygroundPage() {
    const { id } = useParams();
    useEffect(() => {
        if (typeof id !== "string") return;
        getPlaygroundById(id).then((data) => {
            console.log("playground data", data);
        });
    }, [id])
    return(
        <>
        <h1>playground</h1>
        <p>id: {id}</p>
        </>
    )
}