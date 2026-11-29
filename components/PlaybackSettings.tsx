'use client';
import {createContext,useContext} from 'react';
export const PlaybackSettings=createContext({rate:1,setRate:(_rate:number)=>{}});
export const usePlaybackSettings=()=>useContext(PlaybackSettings);
