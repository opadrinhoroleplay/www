<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\File;

class PageController extends Controller
{
    /**
     * Every server-rendered page: route path => view + SEO metadata.
     * Descriptions are hand-written (~150 chars, pt-PT); titles mirror each page's H1.
     */
    public const PAGES = [
        '/' => [
            'view' => 'pages.home',
            'title' => 'O Padrinho Roleplay — Servidor Português de GTA V RP',
            'description' => 'Servidor português de GTA V (FiveM) inspirado na máfia dos anos 40/50. Cria a tua personagem e vive histórias únicas nas ruas de Los Santos.',
        ],
        '/guias/regras-do-servidor' => [
            'view' => 'pages.guias.regras-do-servidor',
            'title' => 'Regras do Servidor — O Padrinho Roleplay',
            'description' => 'As regras essenciais do O Padrinho Roleplay: respeito ao roleplay, conduta da máfia, comportamento geral e consequências das infrações.',
        ],
        '/guias/como-fazer-roleplay' => [
            'view' => 'pages.guias.como-fazer-roleplay',
            'title' => 'Como Fazer Roleplay — O Padrinho Roleplay',
            'description' => 'Aprende a fazer roleplay de qualidade: imersão na personagem, interações realistas e boas práticas para brilhar em Los Santos.',
        ],
        '/guias/criar-personagens' => [
            'view' => 'pages.guias.criar-personagens',
            'title' => 'Criar Personagens — O Padrinho Roleplay',
            'description' => 'Guia para criares personagens memoráveis: história, personalidade e integração no universo da máfia dos anos 40/50 do O Padrinho Roleplay.',
        ],
        '/guias/sistema-de-progressao' => [
            'view' => 'pages.guias.sistema-de-progressao',
            'title' => 'Sistema de Progressão — O Padrinho Roleplay',
            'description' => 'Descobre o sistema de progressão do O Padrinho Roleplay e como evoluir dentro da comunidade através do teu empenho e dedicação.',
        ],
        '/guias/economia' => [
            'view' => 'pages.guias.economia',
            'title' => 'Economia do Servidor — O Padrinho Roleplay',
            'description' => 'Guia da economia do O Padrinho Roleplay: dinheiro limpo e sujo, negócios, empregos e como gerir as finanças da tua personagem.',
        ],
        '/guias/faccoes-e-organizacoes' => [
            'view' => 'pages.guias.faccoes-e-organizacoes',
            'title' => 'Facções e Organizações — O Padrinho Roleplay',
            'description' => 'As famílias, facções e organizações do O Padrinho Roleplay: hierarquias, alianças, rivalidades e como escolher o teu legado em Los Santos.',
        ],
        '/guias/diretrizes' => [
            'view' => 'pages.guias.diretrizes',
            'title' => 'Diretrizes de Roleplay — O Padrinho Roleplay',
            'description' => 'As diretrizes do O Padrinho Roleplay: Meta-Gaming, Powergaming, Fail-RP, Combat Logging e tudo o que precisas de saber antes de entrar.',
        ],
        '/guias/tickets-e-bugs' => [
            'view' => 'pages.guias.tickets-e-bugs',
            'title' => 'Tickets e Bugs — O Padrinho Roleplay',
            'description' => 'Aprende a reportar bugs e a criar tickets no O Padrinho Roleplay para nos ajudares a melhorar a cidade e manter a qualidade do servidor.',
        ],
        '/guias/live-service' => [
            'view' => 'pages.guias.live-service',
            'title' => 'Live Service — O Padrinho Roleplay',
            'description' => 'O modelo live service do O Padrinho Roleplay: atualizações regulares, eventos dinâmicos e melhorias contínuas no servidor.',
        ],
        '/guias/quiz' => [
            'view' => 'pages.guias.quiz-page',
            'title' => 'Quiz de Diretrizes — O Padrinho Roleplay',
            'description' => 'Testa os teus conhecimentos das diretrizes do O Padrinho Roleplay neste quiz interativo e prepara-te para o quiz obrigatório do servidor.',
        ],
        '/guias/regras-quiz' => [
            'view' => 'pages.guias.quiz-page',
            'title' => 'Quiz de Regras — O Padrinho Roleplay',
            'description' => 'Testa os teus conhecimentos das regras do servidor O Padrinho Roleplay neste quiz interativo e prova que estás pronto para a Família.',
        ],
        '/historia' => [
            'view' => 'pages.historia.index',
            'title' => 'A Nossa História — O Padrinho Roleplay',
            'description' => 'A história da comunidade O Padrinho Roleplay e da cena portuguesa de Grand Theft Auto multiplayer, desde o IRC e SA-MP até ao FiveM.',
        ],
        '/historia/gtapt' => [
            'view' => 'pages.historia.gtapt',
            'title' => 'História da GTApt — O Padrinho Roleplay',
            'description' => 'A história da GTApt, a maior comunidade portuguesa de Grand Theft Auto: as origens no IRC, a era do SA-MP e os anos dourados.',
            'type' => 'article',
        ],
        '/historia/entrevista-yield' => [
            'view' => 'pages.historia.entrevista-yield',
            'title' => 'Entrevista ao Fundador da GTApt — O Padrinho Roleplay',
            'description' => 'Entrevista a Yield, fundador da GTApt, sobre a evolução da maior comunidade portuguesa de GTA: bastidores, decisões e memórias.',
            'type' => 'article',
        ],
    ];

    public function show(string $path = '/')
    {
        $path = '/' . ltrim($path, '/');
        $page = self::PAGES[$path];

        $meta = [
            'title' => $page['title'],
            'description' => $page['description'],
            'canonical' => rtrim(config('app.url'), '/') . ($path === '/' ? '/' : $path),
            'type' => $page['type'] ?? 'website',
            'jsonld' => $this->jsonld($path, $page),
            'preload_hero' => $path === '/',
        ];

        $data = ['meta' => $meta];

        if ($path === '/') {
            $data['referral'] = $this->referralName();
        }

        if (in_array($path, ['/guias/quiz', '/guias/regras-quiz'], true)) {
            $data += $this->quizData($path);
        }

        return view($page['view'], $data);
    }

    private function referralName(): ?string
    {
        $name = request()->cookie('referral_username');

        if (!$name || !\App\Services\ReferralValidator::isValidUser($name)) {
            if ($name) {
                cookie()->queue(cookie()->forget('referral_username'));
            }
            return null;
        }

        return $name;
    }

    private function quizData(string $path): array
    {
        if ($path === '/guias/quiz') {
            return [
                'quiz' => json_decode(File::get(resource_path('data/quiz-diretrizes.json')), true),
                'quizTitle' => 'Prova o Teu Valor',
                'quizIntro' => 'Testa os teus conhecimentos das diretrizes de roleplay. No servidor terás de passar num quiz obrigatório como este — pratica aqui antes de entrares.',
                'quizMessages' => [
                    'success' => 'Parabéns, Soldato! Estás pronto para te juntares à Família!',
                    'partial' => 'Estás no caminho certo para te tornares um verdadeiro membro da Família!',
                    'failure' => 'Continua a estudar as regras da Família para te tornares um de nós!',
                ],
            ];
        }

        return [
            'quiz' => json_decode(File::get(resource_path('data/quiz-regras.json')), true),
            'quizTitle' => 'Conheces as Regras?',
            'quizIntro' => 'Testa os teus conhecimentos das regras do servidor. No servidor terás de passar num quiz obrigatório como este — pratica aqui antes de entrares.',
            'quizMessages' => [
                'success' => 'Parabéns! Demonstraste um excelente conhecimento das regras!',
                'partial' => 'Estás no bom caminho! Continua a estudar as regras para te tornares um membro exemplar!',
                'failure' => 'Continua a estudar as regras para melhor compreenderes o nosso servidor!',
            ],
        ];
    }

    private function jsonld(string $path, array $page): array
    {
        $base = rtrim(config('app.url'), '/');
        $schemas = [];

        if ($path === '/') {
            $schemas[] = [
                '@context' => 'https://schema.org',
                '@type' => 'Organization',
                'name' => 'O Padrinho Roleplay',
                'url' => $base . '/',
                'logo' => $base . '/logo.png',
                'sameAs' => [
                    'https://www.facebook.com/opadrinhorp',
                    'https://www.instagram.com/opadrinhoroleplay',
                    'https://github.com/opadrinhoroleplay',
                    'https://chat.opadrinhoroleplay.pt',
                ],
            ];
            $schemas[] = [
                '@context' => 'https://schema.org',
                '@type' => 'WebSite',
                'name' => 'O Padrinho Roleplay',
                'url' => $base . '/',
                'inLanguage' => 'pt-PT',
            ];

            $faqs = json_decode(File::get(resource_path('data/faq.json')), true);
            $schemas[] = [
                '@context' => 'https://schema.org',
                '@type' => 'FAQPage',
                'mainEntity' => array_map(fn ($faq) => [
                    '@type' => 'Question',
                    'name' => $faq['question'],
                    'acceptedAnswer' => ['@type' => 'Answer', 'text' => $faq['answer']],
                ], $faqs),
            ];

            return $schemas;
        }

        $crumbs = [['name' => 'Início', 'item' => $base . '/']];
        if (str_starts_with($path, '/historia/')) {
            $crumbs[] = ['name' => 'A Nossa História', 'item' => $base . '/historia'];
        }
        $crumbs[] = ['name' => preg_replace('/ — O Padrinho Roleplay$/u', '', $page['title'])];

        $schemas[] = [
            '@context' => 'https://schema.org',
            '@type' => 'BreadcrumbList',
            'itemListElement' => array_map(fn ($crumb, $i) => array_filter([
                '@type' => 'ListItem',
                'position' => $i + 1,
                'name' => $crumb['name'],
                'item' => $crumb['item'] ?? null,
            ]), $crumbs, array_keys($crumbs)),
        ];

        if (($page['type'] ?? null) === 'article') {
            $schemas[] = [
                '@context' => 'https://schema.org',
                '@type' => 'Article',
                'headline' => preg_replace('/ — O Padrinho Roleplay$/u', '', $page['title']),
                'description' => $page['description'],
                'image' => $base . '/og-image.jpg',
                'inLanguage' => 'pt-PT',
                'mainEntityOfPage' => $base . $path,
                'publisher' => [
                    '@type' => 'Organization',
                    'name' => 'O Padrinho Roleplay',
                    'logo' => ['@type' => 'ImageObject', 'url' => $base . '/logo.png'],
                ],
            ];
        }

        return $schemas;
    }
}
