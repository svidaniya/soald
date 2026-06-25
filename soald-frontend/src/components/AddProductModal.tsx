import { useEffect, useState } from 'react';
import type { SubmitEventHandler } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import type { GoalOperator, Marketplace, NewUserProductForm, ObservedAttribute, MarketplaceProductSnapshot } from '../types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardDescription, CardHeader, CardTitle } from './ui/card';
import { globalRefreshIntervals } from '@/data/globalData';
import { Skeleton } from './ui/skeleton';
import { GetMarkplaceProductSnapshot } from '@/services/mocks/product/marketplaceProduct';
import { isValidUrl } from '@/lib/utils';



type AddProductModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (form: NewUserProductForm) => void;
};
const observedAttributes: ObservedAttribute[] = [
    'Preço',
    'Avaliação',
    'Quantidade de reviews',
    'Quantidade de compras',
    'Quantidade no estoque',
];
const goalOperators: GoalOperator[] = ['Menor ou igual a', 'Maior ou igual a'];


const initialProductPreview: MarketplaceProductSnapshot | null = null;

const initialForm: NewUserProductForm = {
    url: '',
    marketplace: 'Amazon',
    observedAttribute: 'Preço',
    goalOperator: 'Menor ou igual a',
    targetValue: '',
    refreshInterval: globalRefreshIntervals.default,
    customName: '',
};

export function AddProductModal({ isOpen, onClose, onSubmit }: AddProductModalProps) {
    const [form, setForm] = useState(initialForm);
    const [marketplaceProductData, setProductPreview] = useState(initialProductPreview)
    const [isProductFetching, setIsProductFetching] = useState(false);

    useEffect(() => {
        setForm(initialForm)
        setProductPreview(initialProductPreview)

        return (() => {

        })
    }, [isOpen])

    useEffect(() => {
        if (!isOpen || !form.url || !isValidUrl(form.url)) {
            setIsProductFetching(false);
            return;
        }

        let isCurrent = true;
        setIsProductFetching(true);

        const timeoutId = window.setTimeout(async () => {
            const marketplaceProductData = await GetMarkplaceProductSnapshot(form.url);

            if (!isCurrent) {
                return;
            }

            setForm((current) => ({
                ...current,
                customName: current.customName || marketplaceProductData.name,
            }));

            setProductPreview(marketplaceProductData)

            setIsProductFetching(false);
        }, 500);

        return () => {
            isCurrent = false;
            window.clearTimeout(timeoutId);

        };
    }, [form.marketplace, form.url, isOpen]);

    if (!isOpen) {
        return null;
    }

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        onSubmit(form);
        setForm(initialForm);
        onClose();
    };



    return (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/62 px-4 py-6 backdrop-blur-sm overflow-y-auto">
            <form
                className="w-full max-w-2xl rounded-lg border border-white/10 bg-surface p-6 shadow-soft"
                onSubmit={handleSubmit}
            >
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-semibold text-white">Cadastrar produto</h2>
                        <p className="mt-2 text-sm leading-6 text-white/54">
                            Defina o atributo, a regra da meta e a frequencia de atualizacao.
                        </p>
                    </div>
                    <Button
                        aria-label="Fechar modal"
                        className="h-10 w-10 border-white/10 text-white/70 hover:text-white"
                        size="icon"
                        variant="outline"
                        type="button"
                        onClick={onClose}
                    >
                        <i className="ph ph-x text-lg"></i>
                    </Button>
                </div>

                <div className="mt-6 grid gap-4">

                    <Label className="grid gap-2 text-sm font-medium text-white/78">
                        URL do produto
                        <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-dark/60 px-3">
                            <i className="ph ph-link text-lg text-white/42"></i>
                            <Input
                                className="h-12 border-0 bg-transparent px-0 text-white shadow-none placeholder:text-white/34 focus-visible:ring-0"
                                placeholder="https://marketplace.com/produto"
                                required
                                type="url"
                                value={form.url}
                                onChange={(event) => setForm((current) => ({ ...current, url: event.target.value }))}
                            />
                            {
                                isProductFetching && (<span className='text-xl ph ph-spinner animate-spin'></span>)
                            }
                        </div>
                    </Label>
                    {
                        form.url && isValidUrl(form.url) && (
                            <>
                                <section className='grid gap-4 rounded-lg border border-white/10 bg-dark/42 p-4 lg:grid-cols-[112px_1fr]'>

                                    <img className='h-28 w-28 rounded-lg object-cover' src='https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80'></img>


                                    <div className='min-w-0'>
                                        {
                                            isProductFetching ? (
                                                <>
                                                    <Skeleton className='h-4 w-32' />
                                                    <Skeleton className='h-4 w-72 mt-2' />

                                                </>
                                            ) :

                                                marketplaceProductData && (
                                                    <>
                                                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                                                            {marketplaceProductData.marketplace}
                                                        </p>
                                                        <h3 className="mt-2 text-base font-semibold leading-6 text-white ">
                                                            {marketplaceProductData.name}
                                                        </h3>
                                                        <div className='whitespace-nowrap mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-5'>
                                                            {
                                                                marketplaceProductData.price ? <>
                                                                    <PreviewMetric label='Preço atual' value={"R$ " + (marketplaceProductData.price || "-").toString()}></PreviewMetric>
                                                                </> : <></>
                                                            }

                                                            {
                                                                marketplaceProductData.rating ? <>
                                                                    <PreviewMetric label='Avaliação' value={marketplaceProductData.rating?.toString() || "-"} icon='star'></PreviewMetric>
                                                                </> : <></>
                                                            }

                                                            {
                                                                marketplaceProductData.reviewCount ? <PreviewMetric label='Reviews' value={marketplaceProductData.reviewCount?.toString() || "-"}></PreviewMetric>
                                                                    : <></>
                                                            }

                                                            {
                                                                marketplaceProductData.purchaseCount ? <PreviewMetric label='Compras' value={marketplaceProductData.purchaseCount?.toString() || "-"}></PreviewMetric>
                                                                    : <></>
                                                            }


                                                            {
                                                                marketplaceProductData.stockQuantity ? <>
                                                                    <PreviewMetric label='Estoque' value={marketplaceProductData.stockQuantity?.toString() || "-"}></PreviewMetric>
                                                                </> :
                                                                    <></>
                                                            }

                                                        </div>
                                                    </>
                                                )



                                        }

                                    </div>
                                </section>
                            </>
                        )
                    }


                    <div className="grid gap-4 md:grid-cols-2">
                        <Label className="grid gap-2 text-sm font-medium text-white/78">
                            Nome personalizado
                            <Input
                                className="h-12 rounded-lg border border-white/10 bg-dark/60 px-3 text-white outline-none placeholder:text-white/34"
                                placeholder="Ex: Placa de video para setup"
                                value={form.customName}
                                onChange={(event) => setForm((current) => ({ ...current, customName: event.target.value }))}
                            />
                        </Label>
                        <Label className="grid gap-2 text-sm font-medium text-white/78">
                            Atributo observado
                            <Select
                                value={form.observedAttribute}
                                onValueChange={(value) =>
                                    setForm((current) => ({
                                        ...current,
                                        observedAttribute: value as ObservedAttribute,
                                    }))
                                }
                            >
                                <SelectTrigger className="!h-12 w-full border-white/10 bg-dark/60 px-3 text-white">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {observedAttributes.map((attribute) => (
                                        <SelectItem key={attribute} value={attribute}>
                                            {attribute}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Label>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Label className="grid gap-2 text-sm font-medium text-white/78">
                            Meta
                            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-dark/60 px-3">
                                <i className="ph ph-target text-lg text-white/42"></i>
                                <Select
                                    value={form.goalOperator}
                                    onValueChange={(value) =>
                                        setForm((current) => ({
                                            ...current,
                                            goalOperator: value as GoalOperator,
                                        }))
                                    }
                                >
                                    <SelectTrigger className="!h-12 w-full border-0 bg-transparent px-0 text-white shadow-none focus-visible:ring-0">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {goalOperators.map((operator) => (
                                            <SelectItem key={operator} value={operator}>
                                                {operator}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </Label>

                        <Label className="grid gap-2 text-sm font-medium text-white/78">
                            Valor da meta
                            <Input
                                className="h-12 rounded-lg border border-white/10 bg-dark/60 px-3 text-white outline-none placeholder:text-white/34"
                                min="0"
                                placeholder={form.observedAttribute === 'Preço' ? '1799.00' : 'Ex: 4.7, 1200, 50'}
                                required
                                step="0.01"
                                type="number"
                                value={form.targetValue}
                                onChange={(event) => setForm((current) => ({ ...current, targetValue: event.target.value }))}
                            />
                        </Label>
                    </div>

                    <Label className="grid gap-2 text-sm font-medium text-white/78">
                        Frequencia de atualizacao
                        <Tabs
                            value={form.refreshInterval.id}
                            onValueChange={(intervalId) =>
                                setForm((current) => ({
                                    ...current,
                                    refreshInterval: globalRefreshIntervals[intervalId],
                                }))
                            }
                            className=""
                        >
                            <TabsList>
                                {
                                    Object.values(globalRefreshIntervals).map((interval) => (
                                        <TabsTrigger key={interval.id} value={interval.id}>{interval.label}</TabsTrigger>
                                    ))
                                }
                            </TabsList>
                            {
                                Object.values(globalRefreshIntervals).map((interval) => (
                                    <TabsContent key={interval.id} value={interval.id}>
                                        <Card>
                                            <CardHeader>
                                                <CardTitle>Frequência {interval.label.toLowerCase()}</CardTitle>
                                                <CardDescription>
                                                    Verificaremos o valor de <span className='font-bold text-success'>{form.observedAttribute.toLowerCase()} </span>
                                                    do seu produto a cada {interval.time}.
                                                </CardDescription>
                                            </CardHeader>

                                        </Card>
                                    </TabsContent>
                                ))
                            }
                        </Tabs>
                    </Label>


                </div>

                <Button
                    className="mt-6 h-12 w-full gap-2 bg-primary px-5 font-semibold text-dark hover:bg-white"
                    type="submit"
                >
                    <i className="ph ph-plus text-lg"></i> Comecar Monitoramento
                </Button>
            </form>
        </div>
    );
}



type PreviewMetricProps = {
    label: string;
    value: string;
    icon?: string;
};


function PreviewMetric({ label, value, icon }: PreviewMetricProps) {
    return (
        <div className="rounded-lg bg-white/[0.055] px-3 py-2 ring-1 ring-white/8">
            <span className="text-xs text-white/45">{label}</span>
            <span className="mt-1 flex items-center  text-sm font-semibold text-white">
                {
                    icon ? <i className={`ph ph-${icon} mr-1`}></i> : <> </>
                }

                {value}
            </span>
        </div>
    );
}
