import type { Marketplace } from "@/types";
export const byURLMarketPlaces : Record<string,Marketplace> = {
    "a.co" : "Amazon",
    "amazon.com.br" : "Amazon",
    "shopee.com.br" : "Shopee"

}

export async function GetMarketPlaceByURL(url : string) : Promise<Marketplace | null> {
    
    await new Promise((resolve) => window.setTimeout(resolve,10))

    const host = new URL(url).hostname.replace("www.", "");
    return byURLMarketPlaces[host] ?? null;
}

//https://shopee.com.br/Blusa-Feminina-Transparente-em-Renda-Geom%C3%A9trica-com-Gola-Alta-Manga-Longa-Sexy-Elegante-Segunda-Pele-Poliamida-elastano-i.1067229535.58257704914