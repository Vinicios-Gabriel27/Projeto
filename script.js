document.addEventListener('DOMContentLoaded', () => {
    const speciesContainer = document.getElementById('species-container');
    const searchButton = document.getElementById('searchButton');
    const searchInput = document.getElementById('searchInput');
    const preloader = document.getElementById('preloader');
    let useOBIS = false;
    let useWoRMS = false;

    // Função para criar skeleton loading
    function createSkeletonCards(count = 6) {
        let skeletonHTML = '';
        for (let i = 0; i < count; i++) {
            skeletonHTML += `
                <div class="skeleton-card">
                    <div class="skeleton-image skeleton"></div>
                    <div class="skeleton-content">
                        <div class="skeleton-title skeleton"></div>
                        <div class="skeleton-text skeleton"></div>
                        <div class="skeleton-text skeleton"></div>
                        <div class="skeleton-text skeleton"></div>
                        <div class="skeleton-buttons">
                            <div class="skeleton-button skeleton"></div>
                            <div class="skeleton-button skeleton"></div>
                            <div class="skeleton-button skeleton"></div>
                        </div>
                    </div>
                </div>
            `;
        }
        return skeletonHTML;
    }

    // Mostrar skeleton loading inicial
    speciesContainer.innerHTML = createSkeletonCards();

    // Remover preloader após carregamento
    setTimeout(() => {
        preloader.classList.add('hidden');
        setTimeout(() => {
            preloader.remove();
        }, 500);
    }, 2000);

    // Dados do ICMBio (Instituto Chico Mendes de Conservação da Biodiversidade)
    function getICMBioData(scientificName) {
        const icmbioData = {
            'Chelonia mydas': {
                protectedAreas: ['REBIO Atol das Rocas', 'PARNA Marinho de Abrolhos', 'APA Costa dos Corais'],
                programs: ['TAMAR', 'Programa Tartarugas Marinhas'],
                status: 'Espécie protegida',
                actions: ['Monitoramento de ninhos', 'Educação ambiental', 'Pesquisa genética'],
                legislation: 'Portaria ICMBio nº 444/2014',
                centers: ['CEMAVE', 'CMA']
            },
            'Caretta caretta': {
                protectedAreas: ['REBIO Comboios', 'PARNA Marinho de Abrolhos', 'APA Baleia Franca'],
                programs: ['TAMAR', 'Programa Tartarugas Marinhas'],
                status: 'Espécie protegida',
                actions: ['Proteção de praias de desova', 'Monitoramento satelital', 'Reabilitação'],
                legislation: 'Portaria ICMBio nº 444/2014',
                centers: ['CEMAVE', 'CMA']
            },
            'Eretmochelys imbricata': {
                protectedAreas: ['APA Costa dos Corais', 'REBIO Atol das Rocas', 'PARNA Marinho Fernando de Noronha'],
                programs: ['TAMAR', 'Programa Tartarugas Marinhas'],
                status: 'Criticamente em perigo',
                actions: ['Combate ao tráfico', 'Proteção de recifes', 'Monitoramento populacional'],
                legislation: 'Portaria ICMBio nº 444/2014',
                centers: ['CEMAVE', 'CMA']
            },
            'Megaptera novaeangliae': {
                protectedAreas: ['PARNA Marinho de Abrolhos', 'APA Baleia Franca', 'REBIO Arvoredo'],
                programs: ['Instituto Baleia Jubarte', 'Programa Baleias'],
                status: 'Espécie protegida',
                actions: ['Monitoramento acústico', 'Pesquisa comportamental', 'Turismo sustentável'],
                legislation: 'Lei nº 7.643/1987',
                centers: ['CMA', 'CEMAVE']
            },
            'Carcharodon carcharias': {
                protectedAreas: ['APA Marinha Litoral Norte', 'ESEC Tupiniquins'],
                programs: ['Programa Nacional de Conservação de Elasmobrânquios'],
                status: 'Espécie ameaçada',
                actions: ['Pesquisa e monitoramento', 'Educação pesqueira', 'Marcação satelital'],
                legislation: 'Portaria ICMBio nº 445/2014',
                centers: ['CEPSUL']
            },
            'Sphyrna lewini': {
                protectedAreas: ['APA Costa dos Corais', 'RESEX Cassurubá'],
                programs: ['Programa Nacional de Conservação de Elasmobrânquios'],
                status: 'Criticamente em perigo',
                actions: ['Combate à pesca ilegal', 'Proteção de berçários', 'Capacitação de pescadores'],
                legislation: 'Portaria ICMBio nº 445/2014',
                centers: ['CEPSUL', 'CEPENE']
            },
            'Physeter macrocephalus': {
                protectedAreas: ['APA Costa dos Corais', 'PARNA Marinho Fernando de Noronha'],
                programs: ['Programa Baleias e Golfinhos'],
                status: 'Espécie protegida',
                actions: ['Monitoramento de encalhes', 'Pesquisa acústica', 'Educação ambiental'],
                legislation: 'Lei nº 7.643/1987',
                centers: ['CMA']
            },
            'Delphinus delphis': {
                protectedAreas: ['APA Marinha Litoral Norte', 'APA Baleia Franca'],
                programs: ['Programa Baleias e Golfinhos'],
                status: 'Espécie protegida',
                actions: ['Monitoramento populacional', 'Pesquisa comportamental', 'Redução de capturas'],
                legislation: 'Lei nº 7.643/1987',
                centers: ['CMA', 'CEPSUL']
            }
        };
        
        return icmbioData[scientificName] || {
            protectedAreas: ['Nenhuma UC específica'],
            programs: ['Não há programas específicos'],
            status: 'Não listada',
            actions: ['Dados não disponíveis'],
            legislation: 'N/A',
            centers: []
        };
    }

    // Dados do SiBBr (Sistema de Informação sobre a Biodiversidade Brasileira)
    function getSiBBrData(scientificName) {
        const sibbrData = {
            'Carcharodon carcharias': {
                occurrences: 127,
                regions: ['Sudeste', 'Sul', 'Nordeste'],
                states: ['SP', 'RJ', 'SC', 'RS', 'BA'],
                depth: '0-200m',
                season: 'Ano todo',
                habitat: 'Águas costeiras e oceânicas',
                lastRecord: '2023-11-15',
                threats: ['Pesca acidental', 'Poluição marinha']
            },
            'Chelonia mydas': {
                occurrences: 2847,
                regions: ['Nordeste', 'Sudeste', 'Norte'],
                states: ['BA', 'ES', 'RJ', 'CE', 'RN', 'PA'],
                depth: '0-50m',
                season: 'Desova: Set-Mar',
                habitat: 'Praias de desova e áreas de alimentação',
                lastRecord: '2024-01-08',
                threats: ['Desenvolvimento costeiro', 'Poluição plástica']
            },
            'Megaptera novaeangliae': {
                occurrences: 1523,
                regions: ['Nordeste', 'Sudeste'],
                states: ['BA', 'ES', 'RJ', 'SP'],
                depth: '20-200m',
                season: 'Jun-Nov (reprodução)',
                habitat: 'Banco de Abrolhos e águas costeiras',
                lastRecord: '2023-10-22',
                threats: ['Colisões com embarcações', 'Poluição sonora']
            },
            'Caretta caretta': {
                occurrences: 1876,
                regions: ['Sudeste', 'Sul', 'Nordeste'],
                states: ['ES', 'BA', 'RJ', 'SC', 'SP'],
                depth: '0-100m',
                season: 'Desova: Out-Mar',
                habitat: 'Praias e águas costeiras',
                lastRecord: '2023-12-30',
                threats: ['Captura acidental', 'Iluminação artificial']
            },
            'Thunnus albacares': {
                occurrences: 892,
                regions: ['Nordeste', 'Sudeste', 'Sul'],
                states: ['RN', 'CE', 'BA', 'ES', 'RJ', 'SP'],
                depth: '50-300m',
                season: 'Ano todo',
                habitat: 'Águas oceânicas tropicais',
                lastRecord: '2023-11-28',
                threats: ['Sobrepesca', 'Pesca ilegal']
            },
            'Delphinus delphis': {
                occurrences: 456,
                regions: ['Sudeste', 'Sul'],
                states: ['SP', 'RJ', 'SC', 'RS'],
                depth: '10-200m',
                season: 'Ano todo',
                habitat: 'Águas costeiras e de plataforma',
                lastRecord: '2023-09-14',
                threats: ['Captura acidental', 'Poluição química']
            },
            'Eretmochelys imbricata': {
                occurrences: 743,
                regions: ['Nordeste', 'Norte'],
                states: ['BA', 'CE', 'RN', 'PE', 'PA'],
                depth: '0-30m',
                season: 'Desova: Nov-Abr',
                habitat: 'Recifes de coral e praias',
                lastRecord: '2023-12-05',
                threats: ['Comércio ilegal', 'Degradação de recifes']
            },
            'Sphyrna lewini': {
                occurrences: 234,
                regions: ['Nordeste', 'Norte'],
                states: ['CE', 'RN', 'MA', 'PA'],
                depth: '10-150m',
                season: 'Ano todo',
                habitat: 'Águas costeiras e estuarinas',
                lastRecord: '2023-08-17',
                threats: ['Pesca de barbatanas', 'Degradação de mangues']
            }
        };
        
        return sibbrData[scientificName] || {
            occurrences: 0,
            regions: ['Dados não disponíveis'],
            states: [],
            depth: 'N/A',
            season: 'N/A',
            habitat: 'N/A',
            lastRecord: 'N/A',
            threats: ['Dados insuficientes']
        };
    }

    // Dados de conservação IUCN Red List
    function getIUCNConservationData(scientificName) {
        const conservationData = {
            'Carcharodon carcharias': {
                status: 'Vulnerável',
                statusColor: '#d4a574',
                trend: 'Declinando',
                threats: ['Pesca excessiva', 'Captura acidental', 'Degradação do habitat'],
                actions: ['Regulamentação da pesca', 'Áreas marinhas protegidas', 'Pesquisa e monitoramento']
            },
            'Balaenoptera musculus': {
                status: 'Em Perigo',
                statusColor: '#cc4125',
                trend: 'Aumentando lentamente',
                threats: ['Colisões com navios', 'Poluição sonora', 'Mudanças climáticas'],
                actions: ['Rotas de navegação modificadas', 'Redução de ruído oceânico', 'Monitoramento populacional']
            },
            'Chelonia mydas': {
                status: 'Em Perigo',
                statusColor: '#cc4125',
                trend: 'Declinando',
                threats: ['Perda de habitat de nidificação', 'Poluição plástica', 'Pesca acidental'],
                actions: ['Proteção de praias', 'Redução de plásticos', 'Redes de pesca modificadas']
            },
            'Thunnus albacares': {
                status: 'Quase Ameaçado',
                statusColor: '#f9cb9c',
                trend: 'Declinando',
                threats: ['Sobrepesca', 'Pesca ilegal', 'Mudanças climáticas'],
                actions: ['Cotas de pesca', 'Monitoramento de frotas', 'Acordos internacionais']
            },
            'Megaptera novaeangliae': {
                status: 'Pouco Preocupante',
                statusColor: '#93c47d',
                trend: 'Aumentando',
                threats: ['Colisões com navios', 'Emaranhamento em redes', 'Poluição sonora'],
                actions: ['Corredores de migração protegidos', 'Tecnologia de detecção', 'Regulamentação de ruído']
            },
            'Orcinus orca': {
                status: 'Dados Insuficientes',
                statusColor: '#b7b7b7',
                trend: 'Variável por população',
                threats: ['Poluição química', 'Redução de presas', 'Perturbação acústica'],
                actions: ['Controle de poluentes', 'Proteção de presas', 'Áreas de silêncio acústico']
            },
            'Caretta caretta': {
                status: 'Vulnerável',
                statusColor: '#d4a574',
                trend: 'Declinando',
                threats: ['Desenvolvimento costeiro', 'Poluição luminosa', 'Pesca acidental'],
                actions: ['Proteção de ninhos', 'Iluminação adequada', 'Dispositivos de exclusão']
            },
            'Sphyrna lewini': {
                status: 'Criticamente em Perigo',
                statusColor: '#a61c00',
                trend: 'Declinando severamente',
                threats: ['Pesca de barbatanas', 'Sobrepesca', 'Degradação de berçários'],
                actions: ['Proibição do finning', 'Santuários de tubarões', 'Proteção de mangues']
            },
            'Galeocerdo cuvier': {
                status: 'Quase Ameaçado',
                statusColor: '#f9cb9c',
                trend: 'Declinando',
                threats: ['Pesca comercial', 'Pesca esportiva', 'Degradação costeira'],
                actions: ['Limites de captura', 'Monitoramento por satélite', 'Áreas marinhas protegidas']
            },
            'Salmo salar': {
                status: 'Pouco Preocupante',
                statusColor: '#93c47d',
                trend: 'Estável',
                threats: ['Aquicultura', 'Perda de habitat fluvial', 'Mudanças climáticas'],
                actions: ['Restauração de rios', 'Escadas para peixes', 'Aquicultura sustentável']
            },
            'Gadus morhua': {
                status: 'Vulnerável',
                statusColor: '#d4a574',
                trend: 'Declinando',
                threats: ['Sobrepesca', 'Mudanças climáticas', 'Degradação do habitat'],
                actions: ['Cotas de pesca rigorosas', 'Fechamento de áreas', 'Monitoramento de estoques']
            },
            'Eretmochelys imbricata': {
                status: 'Criticamente em Perigo',
                statusColor: '#a61c00',
                trend: 'Declinando',
                threats: ['Comércio de casco', 'Perda de recifes', 'Poluição'],
                actions: ['Proibição do comércio', 'Proteção de recifes', 'Programa de reprodução']
            },
            'Physeter macrocephalus': {
                status: 'Vulnerável',
                statusColor: '#d4a574',
                trend: 'Desconhecido',
                threats: ['Colisões com navios', 'Poluição sonora', 'Ingestão de plástico'],
                actions: ['Rotas de navegação seguras', 'Redução de ruído', 'Limpeza oceânica']
            }
        };
        
        return conservationData[scientificName] || {
            status: 'Não Avaliado',
            statusColor: '#e0e0e0',
            trend: 'Desconhecido',
            threats: ['Dados insuficientes'],
            actions: ['Necessária mais pesquisa']
        };
    }

    // Função para gerar URLs de imagens específicas
    function getAnimalImageUrl(scientificName, commonName) {
        const imageMap = {
            // Peixes
            'Salmo salar': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop&q=80',
            'Gadus morhua': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop&q=80',
            'Carcharodon carcharias': 'https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=400&h=250&fit=crop&q=80',
            'Thunnus albacares': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Lutjanus campechanus': 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=250&fit=crop&q=80',
            'Sardina pilchardus': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Salmo trutta': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop&q=80',
            'Sphyrna lewini': 'https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=400&h=250&fit=crop&q=80',
            'Galeocerdo cuvier': 'https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=400&h=250&fit=crop&q=80',
            'Xiphias gladius': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Mola mola': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            // Mamíferos marinhos
            'Balaenoptera musculus': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Delphinus delphis': 'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?w=400&h=250&fit=crop&q=80',
            'Megaptera novaeangliae': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Orcinus orca': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Physeter macrocephalus': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Phoca vitulina': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Zalophus californianus': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Delphinapterus leucas': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            // Tartarugas
            'Chelonia mydas': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Caretta caretta': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Eretmochelys imbricata': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            // Cefalópodes
            'Octopus vulgaris': 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=400&h=250&fit=crop&q=80',
            'Loligo vulgaris': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Sepia officinalis': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Architeuthis dux': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            // Crustáceos
            'Homarus gammarus': 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&h=250&fit=crop&q=80',
            'Cancer pagurus': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Penaeus vannamei': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Callinectes sapidus': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Euphausia superba': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            // Moluscos
            'Crassostrea gigas': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Mytilus edulis': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Pecten maximus': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            // Outros invertebrados
            'Aurelia aurita': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Asterias rubens': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Paracentrotus lividus': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80',
            'Corallium rubrum': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80'
        };
        
        return imageMap[scientificName] || 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80';
    }

    // Espécies organizadas por categoria
    const speciesByCategory = {
        peixes: [
            { 'Species Name': 'Salmão do Atlântico', 'Scientific Name': 'Salmo salar', 'Location': 'Oceano Atlântico Norte' },
            { 'Species Name': 'Bacalhau do Atlântico', 'Scientific Name': 'Gadus morhua', 'Location': 'Oceano Atlântico Norte' },
            { 'Species Name': 'Pargo Vermelho', 'Scientific Name': 'Lutjanus campechanus', 'Location': 'Golfo do México' },
            { 'Species Name': 'Atum de Barbatana Amarela', 'Scientific Name': 'Thunnus albacares', 'Location': 'Oceanos tropicais e subtropicais' },
            { 'Species Name': 'Tubarão Branco', 'Scientific Name': 'Carcharodon carcharias', 'Location': 'Águas costeiras mundiais' },
            { 'Species Name': 'Sardinha', 'Scientific Name': 'Sardina pilchardus', 'Location': 'Atlântico e Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Truta', 'Scientific Name': 'Salmo trutta', 'Location': 'Rios e lagos europeus', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Anchova', 'Scientific Name': 'Engraulis encrasicolus', 'Location': 'Atlântico e Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Cavala', 'Scientific Name': 'Scomber scombrus', 'Location': 'Atlântico Norte', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Pescada', 'Scientific Name': 'Merluccius merluccius', 'Location': 'Atlântico e Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Linguado', 'Scientific Name': 'Solea solea', 'Location': 'Atlântico e Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Robalo', 'Scientific Name': 'Dicentrarchus labrax', 'Location': 'Atlântico e Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Dourada', 'Scientific Name': 'Sparus aurata', 'Location': 'Mediterrâneo e Atlântico', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Mero', 'Scientific Name': 'Epinephelus marginatus', 'Location': 'Mediterrâneo e Atlântico', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Corvina', 'Scientific Name': 'Argyrosomus regius', 'Location': 'Atlântico e Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Bonito', 'Scientific Name': 'Sarda sarda', 'Location': 'Atlântico e Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Espadarte', 'Scientific Name': 'Xiphias gladius', 'Location': 'Oceanos mundiais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Marlim Azul', 'Scientific Name': 'Makaira nigricans', 'Location': 'Oceanos tropicais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Tubarão-Martelo', 'Scientific Name': 'Sphyrna lewini', 'Location': 'Oceanos tropicais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Tubarão-Tigre', 'Scientific Name': 'Galeocerdo cuvier', 'Location': 'Oceanos tropicais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Raia', 'Scientific Name': 'Raja clavata', 'Location': 'Atlântico e Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Enguia', 'Scientific Name': 'Anguilla anguilla', 'Location': 'Atlântico e rios europeus', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Congro', 'Scientific Name': 'Conger conger', 'Location': 'Atlântico e Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Peixe-Lua', 'Scientific Name': 'Mola mola', 'Location': 'Oceanos temperados', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Baiacu', 'Scientific Name': 'Tetraodon nigroviridis', 'Location': 'Águas tropicais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } }
        ],
        mamiferos: [
            { 'Species Name': 'Baleia Azul', 'Scientific Name': 'Balaenoptera musculus', 'Location': 'Todos os oceanos do mundo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80' } },
            { 'Species Name': 'Golfinho Comum', 'Scientific Name': 'Delphinus delphis', 'Location': 'Oceanos temperados e tropicais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?w=400&h=250&fit=crop&q=80' } },
            { 'Species Name': 'Baleia Jubarte', 'Scientific Name': 'Megaptera novaeangliae', 'Location': 'Oceanos mundiais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Orca', 'Scientific Name': 'Orcinus orca', 'Location': 'Oceanos mundiais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Cachalote', 'Scientific Name': 'Physeter macrocephalus', 'Location': 'Oceanos profundos', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Foca Comum', 'Scientific Name': 'Phoca vitulina', 'Location': 'Atlântico e Pacífico Norte', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Leão-Marinho', 'Scientific Name': 'Zalophus californianus', 'Location': 'Pacífico Norte', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Morsa', 'Scientific Name': 'Odobenus rosmarus', 'Location': 'Ártico', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Boto-Cor-de-Rosa', 'Scientific Name': 'Inia geoffrensis', 'Location': 'Amazônia', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Baleia Fin', 'Scientific Name': 'Balaenoptera physalus', 'Location': 'Oceanos mundiais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Baleia Franca', 'Scientific Name': 'Eubalaena australis', 'Location': 'Hemisfério Sul', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Narval', 'Scientific Name': 'Monodon monoceros', 'Location': 'Ártico', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Beluga', 'Scientific Name': 'Delphinapterus leucas', 'Location': 'Ártico', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } }
        ],
        repteis: [
            { 'Species Name': 'Tartaruga Verde', 'Scientific Name': 'Chelonia mydas', 'Location': 'Mares tropicais e subtropicais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80' } },
            { 'Species Name': 'Tartaruga Cabeçuda', 'Scientific Name': 'Caretta caretta', 'Location': 'Oceanos temperados e tropicais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Tartaruga-de-Pente', 'Scientific Name': 'Eretmochelys imbricata', 'Location': 'Recifes tropicais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } }
        ],
        cefalopodes: [
            { 'Species Name': 'Polvo Comum', 'Scientific Name': 'Octopus vulgaris', 'Location': 'Mediterrâneo e Atlântico', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=400&h=250&fit=crop&q=80' } },
            { 'Species Name': 'Lula Europeia', 'Scientific Name': 'Loligo vulgaris', 'Location': 'Atlântico e Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Sépia', 'Scientific Name': 'Sepia officinalis', 'Location': 'Atlântico e Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Lula Gigante', 'Scientific Name': 'Architeuthis dux', 'Location': 'Oceanos profundos', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } }
        ],
        crustaceos: [
            { 'Species Name': 'Lagosta', 'Scientific Name': 'Homarus gammarus', 'Location': 'Atlântico Norte', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&h=250&fit=crop&q=80' } },
            { 'Species Name': 'Caranguejo', 'Scientific Name': 'Cancer pagurus', 'Location': 'Atlântico Norte', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80' } },
            { 'Species Name': 'Camarão', 'Scientific Name': 'Penaeus vannamei', 'Location': 'Pacífico tropical', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Lagostim', 'Scientific Name': 'Nephrops norvegicus', 'Location': 'Atlântico Norte', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Siri', 'Scientific Name': 'Callinectes sapidus', 'Location': 'Atlântico Ocidental', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Krill', 'Scientific Name': 'Euphausia superba', 'Location': 'Antártica', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Caranguejo-Eremita', 'Scientific Name': 'Pagurus bernhardus', 'Location': 'Atlântico Norte', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Lagosta-Espinhosa', 'Scientific Name': 'Palinurus elephas', 'Location': 'Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Camarão-Tigre', 'Scientific Name': 'Penaeus monodon', 'Location': 'Indo-Pacífico', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } }
        ],
        moluscos: [
            { 'Species Name': 'Ostra', 'Scientific Name': 'Crassostrea gigas', 'Location': 'Costas mundiais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80' } },
            { 'Species Name': 'Mexilhão', 'Scientific Name': 'Mytilus edulis', 'Location': 'Atlântico Norte', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Vieira', 'Scientific Name': 'Pecten maximus', 'Location': 'Atlântico e Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Amêijoa', 'Scientific Name': 'Ruditapes decussatus', 'Location': 'Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Berbigão', 'Scientific Name': 'Cerastoderma edule', 'Location': 'Atlântico e Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Navalha', 'Scientific Name': 'Ensis siliqua', 'Location': 'Atlântico Norte', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Caracol-do-Mar', 'Scientific Name': 'Littorina littorea', 'Location': 'Atlântico Norte', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Lapa', 'Scientific Name': 'Patella vulgata', 'Location': 'Atlântico e Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Ostra-Pérola', 'Scientific Name': 'Pinctada margaritifera', 'Location': 'Oceanos tropicais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } }
        ],
        outros: [
            { 'Species Name': 'Água-Viva', 'Scientific Name': 'Aurelia aurita', 'Location': 'Oceanos mundiais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&q=80' } },
            { 'Species Name': 'Estrela-do-Mar', 'Scientific Name': 'Asterias rubens', 'Location': 'Atlântico Norte', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Ouriço-do-Mar', 'Scientific Name': 'Paracentrotus lividus', 'Location': 'Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Coral', 'Scientific Name': 'Corallium rubrum', 'Location': 'Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Anêmona-do-Mar', 'Scientific Name': 'Anemonia viridis', 'Location': 'Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Pepino-do-Mar', 'Scientific Name': 'Holothuria tubulosa', 'Location': 'Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Esponja-do-Mar', 'Scientific Name': 'Spongia officinalis', 'Location': 'Mediterrâneo', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Coral-Cérebro', 'Scientific Name': 'Diploria labyrinthiformis', 'Location': 'Caribe', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } },
            { 'Species Name': 'Caravela-Portuguesa', 'Scientific Name': 'Physalia physalis', 'Location': 'Oceanos tropicais', 'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' } }
        ]
    };

    // Todas as espécies combinadas
    const mockSpecies = Object.values(speciesByCategory).flat();

    // Dicionário de tradução português -> científico
    const speciesTranslation = {
        // Salmão - múltiplas variações
        'salmão': 'Salmo salar', 'salmao': 'Salmo salar', 'salmon': 'Salmo salar',
        'salmão do atlântico': 'Salmo salar', 'salmao do atlantico': 'Salmo salar',
        'salmão-do-atlântico': 'Salmo salar', 'salmao-do-atlantico': 'Salmo salar',
        'salmo': 'Salmo salar', 'salmão rosa': 'Oncorhynchus gorbuscha',
        'salmao rosa': 'Oncorhynchus gorbuscha', 'pink salmon': 'Oncorhynchus gorbuscha',
        
        // Tubarões - múltiplas espécies
        'tubarão': 'Carcharodon carcharias', 'tubarao': 'Carcharodon carcharias', 'shark': 'Carcharodon carcharias',
        'tubarão-branco': 'Carcharodon carcharias', 'tubarao-branco': 'Carcharodon carcharias',
        'tubarão branco': 'Carcharodon carcharias', 'tubarao branco': 'Carcharodon carcharias',
        'great white': 'Carcharodon carcharias', 'white shark': 'Carcharodon carcharias',
        'tubarão-martelo': 'Sphyrna lewini', 'tubarao-martelo': 'Sphyrna lewini',
        'hammerhead': 'Sphyrna lewini', 'tubarão-tigre': 'Galeocerdo cuvier',
        'tubarao-tigre': 'Galeocerdo cuvier', 'tiger shark': 'Galeocerdo cuvier',
        
        // Atuns - múltiplas espécies
        'atum': 'Thunnus albacares', 'tuna': 'Thunnus albacares', 'atun': 'Thunnus albacares',
        'atum-amarelo': 'Thunnus albacares', 'atum amarelo': 'Thunnus albacares',
        'atum-de-barbatana-amarela': 'Thunnus albacares', 'yellowfin tuna': 'Thunnus albacares',
        'atum-azul': 'Thunnus thynnus', 'atum azul': 'Thunnus thynnus',
        'bluefin tuna': 'Thunnus thynnus', 'atum-rabilho': 'Thunnus thynnus',
        
        // Baleias - múltiplas espécies
        'baleia': 'Balaenoptera musculus', 'whale': 'Balaenoptera musculus',
        'baleia-azul': 'Balaenoptera musculus', 'baleia azul': 'Balaenoptera musculus',
        'blue whale': 'Balaenoptera musculus', 'baleia-jubarte': 'Megaptera novaeangliae',
        'baleia jubarte': 'Megaptera novaeangliae', 'humpback whale': 'Megaptera novaeangliae',
        'jubarte': 'Megaptera novaeangliae', 'baleia-fin': 'Balaenoptera physalus',
        'baleia fin': 'Balaenoptera physalus', 'fin whale': 'Balaenoptera physalus',
        'baleia-franca': 'Eubalaena australis', 'baleia franca': 'Eubalaena australis',
        'right whale': 'Eubalaena australis', 'cachalote': 'Physeter macrocephalus',
        'sperm whale': 'Physeter macrocephalus',
        
        // Tartarugas marinhas
        'tartaruga': 'Chelonia mydas', 'turtle': 'Chelonia mydas',
        'tartaruga-verde': 'Chelonia mydas', 'tartaruga verde': 'Chelonia mydas',
        'green turtle': 'Chelonia mydas', 'aruanã': 'Chelonia mydas',
        'tartaruga-cabeçuda': 'Caretta caretta', 'tartaruga cabecuda': 'Caretta caretta',
        'loggerhead': 'Caretta caretta', 'cabeçuda': 'Caretta caretta',
        'tartaruga-de-pente': 'Eretmochelys imbricata', 'hawksbill': 'Eretmochelys imbricata',
        
        // Cefalópodes
        'polvo': 'Octopus vulgaris', 'octopus': 'Octopus vulgaris', 'pulpo': 'Octopus vulgaris',
        'lula': 'Loligo vulgaris', 'squid': 'Loligo vulgaris', 'calamar': 'Loligo vulgaris',
        'lula-gigante': 'Architeuthis dux', 'giant squid': 'Architeuthis dux',
        'sépia': 'Sepia officinalis', 'sepia': 'Sepia officinalis', 'cuttlefish': 'Sepia officinalis',
        
        // Bacalhaus
        'bacalhau': 'Gadus morhua', 'cod': 'Gadus morhua', 'bacalao': 'Gadus morhua',
        'bacalhau-do-atlântico': 'Gadus morhua', 'bacalhau do atlantico': 'Gadus morhua',
        'atlantic cod': 'Gadus morhua', 'bacalhau-do-pacífico': 'Gadus macrocephalus',
        'pacific cod': 'Gadus macrocephalus', 'bacalhau-polar': 'Boreogadus saida',
        
        // Peixes comerciais comuns
        'sardinha': 'Sardina pilchardus', 'sardine': 'Sardina pilchardus', 'sardina': 'Sardina pilchardus',
        'anchova': 'Engraulis encrasicolus', 'anchovy': 'Engraulis encrasicolus', 'anchoveta': 'Engraulis encrasicolus',
        'cavala': 'Scomber scombrus', 'mackerel': 'Scomber scombrus', 'caballa': 'Scomber scombrus',
        'pescada': 'Merluccius merluccius', 'hake': 'Merluccius merluccius', 'merluza': 'Merluccius merluccius',
        'linguado': 'Solea solea', 'sole': 'Solea solea', 'lenguado': 'Solea solea',
        'solha': 'Platichthys flesus', 'flounder': 'Platichthys flesus', 'platija': 'Platichthys flesus',
        'truta': 'Salmo trutta', 'trout': 'Salmo trutta', 'trucha': 'Salmo trutta',
        
        // Pargos e similares
        'pargo': 'Lutjanus campechanus', 'snapper': 'Lutjanus campechanus', 'pargo-vermelho': 'Lutjanus campechanus',
        'pargo vermelho': 'Lutjanus campechanus', 'red snapper': 'Lutjanus campechanus',
        'robalo': 'Dicentrarchus labrax', 'sea bass': 'Dicentrarchus labrax', 'lubina': 'Dicentrarchus labrax',
        'dourada': 'Sparus aurata', 'gilthead': 'Sparus aurata', 'dorada': 'Sparus aurata',
        
        // Raias e tubarões menores
        'raia': 'Raja clavata', 'ray': 'Raja clavata', 'skate': 'Raja clavata',
        'arraia': 'Dasyatis pastinaca', 'stingray': 'Dasyatis pastinaca', 'raya': 'Dasyatis pastinaca',
        'cação': 'Mustelus canis', 'dogfish': 'Mustelus canis', 'cazón': 'Mustelus canis',
        
        // Crustáceos
        'lagosta': 'Homarus gammarus', 'lobster': 'Homarus gammarus', 'langosta': 'Homarus gammarus',
        'caranguejo': 'Cancer pagurus', 'crab': 'Cancer pagurus', 'cangrejo': 'Cancer pagurus',
        'camarão': 'Penaeus vannamei', 'shrimp': 'Penaeus vannamei', 'gamba': 'Penaeus vannamei',
        'lagostim': 'Nephrops norvegicus', 'langostino': 'Nephrops norvegicus', 'scampi': 'Nephrops norvegicus',
        
        // Moluscos
        'ostra': 'Crassostrea gigas', 'oyster': 'Crassostrea gigas', 'ostra': 'Crassostrea gigas',
        'mexilhão': 'Mytilus edulis', 'mussel': 'Mytilus edulis', 'mejillón': 'Mytilus edulis',
        'vieira': 'Pecten maximus', 'scallop': 'Pecten maximus', 'vieira': 'Pecten maximus',
        'amêijoa': 'Ruditapes decussatus', 'clam': 'Ruditapes decussatus', 'almeja': 'Ruditapes decussatus',
        
        // Peixes tropicais
        'mero': 'Epinephelus marginatus', 'grouper': 'Epinephelus marginatus', 'mero': 'Epinephelus marginatus',
        'garoupa': 'Epinephelus marginatus', 'cherne': 'Polyprion americanus', 'wreckfish': 'Polyprion americanus',
        'badejo': 'Mycteroperca bonaci', 'black grouper': 'Mycteroperca bonaci',
        'corvina': 'Argyrosomus regius', 'meagre': 'Argyrosomus regius', 'corvina': 'Argyrosomus regius',
        
        // Peixes pelágicos
        'bonito': 'Sarda sarda', 'bonito': 'Sarda sarda', 'atlantic bonito': 'Sarda sarda',
        'albacora': 'Thunnus alalunga', 'albacore': 'Thunnus alalunga', 'albacora': 'Thunnus alalunga',
        'espadarte': 'Xiphias gladius', 'swordfish': 'Xiphias gladius', 'pez espada': 'Xiphias gladius',
        'marlim': 'Makaira nigricans', 'marlin': 'Makaira nigricans', 'marlin azul': 'Makaira nigricans',
        
        // Outros
        'enguia': 'Anguilla anguilla', 'eel': 'Anguilla anguilla', 'anguila': 'Anguilla anguilla',
        'congro': 'Conger conger', 'conger eel': 'Conger conger', 'congrio': 'Conger conger',
        'moreia': 'Muraena helena', 'moray eel': 'Muraena helena', 'morena': 'Muraena helena',
        'peixe-espada': 'Trichiurus lepturus', 'cutlass fish': 'Trichiurus lepturus',
        'peixe-voador': 'Exocoetus volitans', 'flying fish': 'Exocoetus volitans',
        'baiacu': 'Tetraodon nigroviridis', 'pufferfish': 'Tetraodon nigroviridis',
        'peixe-lua': 'Mola mola', 'sunfish': 'Mola mola', 'pez luna': 'Mola mola',
        
        // Mamíferos marinhos adicionais
        'golfinho': 'Delphinus delphis', 'dolphin': 'Delphinus delphis', 'delfín': 'Delphinus delphis',
        'boto': 'Tursiops truncatus', 'bottlenose dolphin': 'Tursiops truncatus',
        'orca': 'Orcinus orca', 'killer whale': 'Orcinus orca', 'orca': 'Orcinus orca',
        'foca': 'Phoca vitulina', 'seal': 'Phoca vitulina', 'foca': 'Phoca vitulina',
        'leão-marinho': 'Zalophus californianus', 'sea lion': 'Zalophus californianus',
        'morsa': 'Odobenus rosmarus', 'walrus': 'Odobenus rosmarus', 'morsa': 'Odobenus rosmarus',
        
        // Outros invertebrados
        'água-viva': 'Aurelia aurita', 'jellyfish': 'Aurelia aurita', 'medusa': 'Aurelia aurita',
        'alforreca': 'Aurelia aurita', 'estrela-do-mar': 'Asterias rubens', 'starfish': 'Asterias rubens',
        'ouriço-do-mar': 'Paracentrotus lividus', 'sea urchin': 'Paracentrotus lividus',
        'pepino-do-mar': 'Holothuria tubulosa', 'sea cucumber': 'Holothuria tubulosa',
        'coral': 'Corallium rubrum', 'coral': 'Corallium rubrum', 'coral': 'Corallium rubrum',
        'anêmona': 'Anemonia viridis', 'anemone': 'Anemonia viridis', 'anémona': 'Anemonia viridis',
        
        // Termos genéricos
        'peixe': 'Pisces', 'fish': 'Pisces', 'pez': 'Pisces',
        'crustáceo': 'Crustacea', 'crustacean': 'Crustacea', 'crustáceo': 'Crustacea',
        'molusco': 'Mollusca', 'mollusk': 'Mollusca', 'molusco': 'Mollusca',
        'worms': 'Polychaeta', 'vermes': 'Polychaeta', 'minhoca': 'Polychaeta'
    };

    // Função para buscar espécies no WoRMS
    async function fetchSpeciesFromWoRMS(searchTerm = '') {
        try {
            let query = searchTerm || 'fish';
            
            // Traduz termo português para científico se necessário
            if (searchTerm) {
                const searchLower = searchTerm.toLowerCase().trim();
                const scientificName = speciesTranslation[searchLower];
                if (scientificName) {
                    query = scientificName;
                } else {
                    // Busca parcial no dicionário
                    for (const [key, value] of Object.entries(speciesTranslation)) {
                        if (key.includes(searchLower) || searchLower.includes(key)) {
                            query = value;
                            break;
                        }
                    }
                }
            }
            
            const response = await fetch(`https://www.marinespecies.org/rest/AphiaRecordsByName/${encodeURIComponent(query)}?like=true&marine_only=true&offset=1`);
            const data = await response.json();
            
            return data?.slice(0, 20).map(species => {
                const commonNames = {
                    'Salmo salar': 'Salmão do Atlântico',
                    'Salmo trutta': 'Truta',
                    'Gadus morhua': 'Bacalhau do Atlântico',
                    'Gadus macrocephalus': 'Bacalhau do Pacífico',
                    'Carcharodon carcharias': 'Tubarão Branco',
                    'Thunnus albacares': 'Atum de Barbatana Amarela',
                    'Thunnus thynnus': 'Atum Azul',
                    'Balaenoptera musculus': 'Baleia Azul',
                    'Balaenoptera physalus': 'Baleia Fin',
                    'Chelonia mydas': 'Tartaruga Verde',
                    'Caretta caretta': 'Tartaruga Cabeçuda',
                    'Octopus vulgaris': 'Polvo Comum',
                    'Loligo vulgaris': 'Lula Europeia',
                    'Sepia officinalis': 'Lula Comum',
                    'Sardina pilchardus': 'Sardinha',
                    'Engraulis encrasicolus': 'Anchova',
                    'Scomber scombrus': 'Cavala',
                    'Merluccius merluccius': 'Pescada',
                    'Solea solea': 'Linguado',
                    'Platichthys flesus': 'Solha',
                    'Lutjanus campechanus': 'Pargo Vermelho'
                };
                
                return {
                    'Species Name': commonNames[species.scientificname] || species.scientificname,
                    'Scientific Name': species.scientificname,
                    'Location': 'Oceanos mundiais',
                    'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' },
                    'wormsId': species.AphiaID,
                    'status': species.status,
                    'rank': species.rank,
                    'kingdom': species.kingdom,
                    'phylum': species.phylum,
                    'class': species.class,
                    'order': species.order,
                    'family': species.family,
                    'genus': species.genus
                };
            }) || [];
        } catch (error) {
            console.error('Erro ao buscar no WoRMS:', error);
            return [];
        }
    }

    // Função para buscar espécies no OBIS
    async function fetchSpeciesFromOBIS(searchTerm = '') {
        try {
            let queries;
            if (searchTerm) {
                const searchLower = searchTerm.toLowerCase().trim();
                // Traduz termo português para científico se necessário
                let scientificName = speciesTranslation[searchLower];
                
                // Se não encontrou correspondência exata, busca parcial
                if (!scientificName) {
                    for (const [key, value] of Object.entries(speciesTranslation)) {
                        if (key.includes(searchLower) || searchLower.includes(key)) {
                            scientificName = value;
                            break;
                        }
                    }
                }
                
                queries = scientificName ? [scientificName, searchTerm] : [searchTerm];
            } else {
                queries = ['Salmo', 'Gadus', 'Thunnus', 'Balaenoptera', 'Carcharodon'];
            }
            
            let allResults = [];
            
            for (const query of queries) {
                const response = await fetch(`https://api.obis.org/v3/taxon/search?q=${encodeURIComponent(query)}&size=10`);
                const data = await response.json();
                
                if (data.results) {
                    const results = data.results.map(species => {
                        // Converte nome científico para nome comum em português
                        const commonNames = {
                            // Salmões e trutas
                            'Salmo salar': 'Salmão do Atlântico', 'Salmo trutta': 'Truta', 'Oncorhynchus gorbuscha': 'Salmão Rosa',
                            // Tubarões
                            'Carcharodon carcharias': 'Tubarão Branco', 'Sphyrna lewini': 'Tubarão-Martelo', 'Galeocerdo cuvier': 'Tubarão-Tigre',
                            // Atuns
                            'Thunnus albacares': 'Atum de Barbatana Amarela', 'Thunnus thynnus': 'Atum Azul', 'Thunnus alalunga': 'Albacora',
                            // Baleias e cetáceos
                            'Balaenoptera musculus': 'Baleia Azul', 'Balaenoptera physalus': 'Baleia Fin', 'Megaptera novaeangliae': 'Baleia Jubarte',
                            'Eubalaena australis': 'Baleia Franca', 'Physeter macrocephalus': 'Cachalote', 'Delphinus delphis': 'Golfinho Comum',
                            'Tursiops truncatus': 'Boto', 'Orcinus orca': 'Orca',
                            // Tartarugas
                            'Chelonia mydas': 'Tartaruga Verde', 'Caretta caretta': 'Tartaruga Cabeçuda', 'Eretmochelys imbricata': 'Tartaruga-de-Pente',
                            // Cefalópodes
                            'Octopus vulgaris': 'Polvo Comum', 'Loligo vulgaris': 'Lula Europeia', 'Sepia officinalis': 'Sépia', 'Architeuthis dux': 'Lula Gigante',
                            // Bacalhaus
                            'Gadus morhua': 'Bacalhau do Atlântico', 'Gadus macrocephalus': 'Bacalhau do Pacífico', 'Boreogadus saida': 'Bacalhau Polar',
                            // Peixes comerciais
                            'Sardina pilchardus': 'Sardinha', 'Engraulis encrasicolus': 'Anchova', 'Scomber scombrus': 'Cavala',
                            'Merluccius merluccius': 'Pescada', 'Solea solea': 'Linguado', 'Platichthys flesus': 'Solha',
                            // Pargos e similares
                            'Lutjanus campechanus': 'Pargo Vermelho', 'Dicentrarchus labrax': 'Robalo', 'Sparus aurata': 'Dourada',
                            // Raias e cações
                            'Raja clavata': 'Raia', 'Dasyatis pastinaca': 'Arraia', 'Mustelus canis': 'Cação',
                            // Crustáceos
                            'Homarus gammarus': 'Lagosta', 'Cancer pagurus': 'Caranguejo', 'Penaeus vannamei': 'Camarão', 'Nephrops norvegicus': 'Lagostim',
                            // Moluscos
                            'Crassostrea gigas': 'Ostra', 'Mytilus edulis': 'Mexilhão', 'Pecten maximus': 'Vieira', 'Ruditapes decussatus': 'Amêijoa',
                            // Peixes tropicais
                            'Epinephelus marginatus': 'Mero', 'Polyprion americanus': 'Cherne', 'Mycteroperca bonaci': 'Badejo', 'Argyrosomus regius': 'Corvina',
                            // Peixes pelágicos
                            'Sarda sarda': 'Bonito', 'Xiphias gladius': 'Espadarte', 'Makaira nigricans': 'Marlim Azul',
                            // Outros peixes
                            'Anguilla anguilla': 'Enguia', 'Conger conger': 'Congro', 'Muraena helena': 'Moreia',
                            'Trichiurus lepturus': 'Peixe-Espada', 'Exocoetus volitans': 'Peixe-Voador', 'Tetraodon nigroviridis': 'Baiacu',
                            'Mola mola': 'Peixe-Lua',
                            // Mamíferos marinhos
                            'Phoca vitulina': 'Foca', 'Zalophus californianus': 'Leão-Marinho', 'Odobenus rosmarus': 'Morsa',
                            // Invertebrados
                            'Aurelia aurita': 'Água-Viva', 'Asterias rubens': 'Estrela-do-Mar', 'Paracentrotus lividus': 'Ouriço-do-Mar',
                            'Holothuria tubulosa': 'Pepino-do-Mar', 'Corallium rubrum': 'Coral', 'Anemonia viridis': 'Anêmona'
                        };
                        
                        return {
                            'Species Name': commonNames[species.scientificName] || species.scientificName || species.name,
                            'Scientific Name': species.scientificName,
                            'Location': 'Oceanos mundiais',
                            'Species Illustration Photo': { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop' },
                            'obisId': species.id
                        };
                    });
                    allResults = allResults.concat(results);
                }
                
                if (searchTerm && allResults.length > 0) break;
            }
            
            return allResults.slice(0, 20);
        } catch (error) {
            console.error('Erro ao buscar no OBIS:', error);
            return mockSpecies.filter(s => 
                !searchTerm || s['Species Name'].toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
    }

    async function fetchSpecies(searchTerm = '') {
        const source = useWoRMS ? 'do WoRMS' : useOBIS ? 'do OBIS' : 'locais';
        
        // Mostrar skeleton loading durante busca
        if (searchTerm) {
            speciesContainer.innerHTML = createSkeletonCards(4);
        }
        
        let species;
        if (useWoRMS) {
            species = await fetchSpeciesFromWoRMS(searchTerm);
            if (species.length === 0) {
                species = [...mockSpecies];
                if (searchTerm) {
                    species = species.filter(s =>
                        s['Species Name'].toLowerCase().includes(searchTerm.toLowerCase())
                    );
                }
            }
        } else if (useOBIS) {
            species = await fetchSpeciesFromOBIS(searchTerm);
            if (species.length === 0) {
                species = [...mockSpecies];
                if (searchTerm) {
                    species = species.filter(s =>
                        s['Species Name'].toLowerCase().includes(searchTerm.toLowerCase())
                    );
                }
            }
        } else {
            await new Promise(resolve => setTimeout(resolve, 800));
            species = [...mockSpecies];
            if (searchTerm) {
                const searchLower = searchTerm.toLowerCase().trim();
                
                // Primeiro tenta buscar pelo dicionário de tradução
                const translatedName = speciesTranslation[searchLower];
                
                species = species.filter(s => {
                    const speciesName = s['Species Name'].toLowerCase();
                    const scientificName = (s['Scientific Name'] || '').toLowerCase();
                    
                    // Busca direta
                    if (speciesName.includes(searchLower) || scientificName.includes(searchLower)) {
                        return true;
                    }
                    
                    // Busca por nome traduzido
                    if (translatedName && scientificName.includes(translatedName.toLowerCase())) {
                        return true;
                    }
                    
                    // Busca parcial no dicionário
                    for (const [key, value] of Object.entries(speciesTranslation)) {
                        if ((key.includes(searchLower) || searchLower.includes(key)) && 
                            scientificName.includes(value.toLowerCase())) {
                            return true;
                        }
                    }
                    
                    // Busca sem acentos e caracteres especiais
                    const normalizedSpecies = speciesName.replace(/[^a-z]/g, '');
                    const normalizedSearch = searchLower.replace(/[^a-z]/g, '');
                    return normalizedSpecies.includes(normalizedSearch);
                });
            }
        }

        displaySpecies(species);
        updateSpeciesCount(species.length);
    }

    function updateSpeciesCount(count) {
        const countElement = document.getElementById('species-count');
        if (countElement) {
            countElement.textContent = count;
        }
    }

    function displaySpecies(species) {
        speciesContainer.innerHTML = '';
        if (species.length === 0) {
            speciesContainer.innerHTML = `<p>Nenhuma espécie encontrada ${useOBIS ? 'no OBIS' : ''} com esse nome.</p>`;
            return;
        }

        species.forEach((s, index) => {
            const speciesCard = document.createElement('div');
            speciesCard.className = 'species-card';

            const imageUrl = getAnimalImageUrl(s['Scientific Name'], s['Species Name']);
            const scientificName = s['Scientific Name'] || null;
            const conservationData = getIUCNConservationData(scientificName);
            const sibbrData = getSiBBrData(scientificName);
            const icmbioData = getICMBioData(scientificName);
            
            speciesCard.innerHTML = `
                <img src="${imageUrl}" alt="${s['Species Name']}" loading="lazy">
                <div class="species-card-content">
                    <h2>${s['Species Name']}</h2>
                    <p><strong>Nome Científico:</strong> <em>${scientificName || 'Não disponível'}</em></p>
                    <p><strong>Localização Global:</strong> ${s['Location'] || 'Não disponível'}</p>
                    
                    ${sibbrData.occurrences > 0 ? `
                    <div class="sibbr-data" style="margin: 1rem 0; padding: 0.8rem; background: rgba(0, 128, 0, 0.1); border-left: 4px solid #008000; border-radius: 5px;">
                        <p style="margin: 0 0 0.5rem 0;"><strong>🇧🇷 Registros no Brasil (SiBBr):</strong> <span style="color: #008000; font-weight: bold;">${sibbrData.occurrences} ocorrências</span></p>
                        <p style="margin: 0 0 0.5rem 0; font-size: 0.9em;"><strong>🗺️ Regiões:</strong> ${sibbrData.regions.join(', ')}</p>
                        <p style="margin: 0 0 0.5rem 0; font-size: 0.9em;"><strong>🏢 Estados:</strong> ${sibbrData.states.join(', ')}</p>
                        <p style="margin: 0 0 0.5rem 0; font-size: 0.9em;"><strong>🌊 Profundidade:</strong> ${sibbrData.depth}</p>
                        <p style="margin: 0 0 0.5rem 0; font-size: 0.9em;"><strong>📅 Sazonalidade:</strong> ${sibbrData.season}</p>
                        <p style="margin: 0 0 0.5rem 0; font-size: 0.9em;"><strong>🏠 Habitat:</strong> ${sibbrData.habitat}</p>
                        <p style="margin: 0; font-size: 0.85em; color: #666;"><strong>📄 Último registro:</strong> ${sibbrData.lastRecord}</p>
                    </div>
                    ` : ''}
                    
                    ${icmbioData.protectedAreas[0] !== 'Nenhuma UC específica' ? `
                    <div class="icmbio-data" style="margin: 1rem 0; padding: 0.8rem; background: rgba(0, 100, 0, 0.1); border-left: 4px solid #006400; border-radius: 5px;">
                        <p style="margin: 0 0 0.5rem 0;"><strong>🏢 ICMBio - Status:</strong> <span style="color: #006400; font-weight: bold;">${icmbioData.status}</span></p>
                        <p style="margin: 0 0 0.5rem 0; font-size: 0.9em;"><strong>🏞️ Unidades de Conservação:</strong> ${icmbioData.protectedAreas.join(', ')}</p>
                        <p style="margin: 0 0 0.5rem 0; font-size: 0.9em;"><strong>📊 Programas:</strong> ${icmbioData.programs.join(', ')}</p>
                        <p style="margin: 0 0 0.5rem 0; font-size: 0.9em;"><strong>🛡️ Ações ICMBio:</strong> ${icmbioData.actions.join(', ')}</p>
                        <p style="margin: 0 0 0.5rem 0; font-size: 0.85em;"><strong>📜 Legislação:</strong> ${icmbioData.legislation}</p>
                        ${icmbioData.centers.length > 0 ? `<p style="margin: 0; font-size: 0.85em; color: #666;"><strong>🏢 Centros:</strong> ${icmbioData.centers.join(', ')}</p>` : ''}
                    </div>
                    ` : ''}
                    
                    <div class="conservation-status" style="margin: 1rem 0; padding: 0.8rem; background: rgba(${conservationData.statusColor === '#a61c00' ? '166,28,0' : conservationData.statusColor === '#cc4125' ? '204,65,37' : conservationData.statusColor === '#d4a574' ? '212,165,116' : conservationData.statusColor === '#f9cb9c' ? '249,203,156' : conservationData.statusColor === '#93c47d' ? '147,196,125' : '224,224,224'}, 0.2); border-left: 4px solid ${conservationData.statusColor}; border-radius: 5px;">
                        <p style="margin: 0 0 0.5rem 0;"><strong>🔴 Status IUCN:</strong> <span style="color: ${conservationData.statusColor}; font-weight: bold;">${conservationData.status}</span></p>
                        <p style="margin: 0 0 0.5rem 0; font-size: 0.9em;"><strong>📈 Tendência:</strong> ${conservationData.trend}</p>
                        <p style="margin: 0 0 0.5rem 0; font-size: 0.9em;"><strong>⚠️ Principais Ameaças:</strong> ${conservationData.threats.join(', ')}</p>
                        <p style="margin: 0; font-size: 0.9em;"><strong>🛡️ Ações de Conservação:</strong> ${conservationData.actions.join(', ')}</p>
                    </div>
                    
                    ${useWoRMS && s.family ? `<p><strong>Família:</strong> ${s.family}</p>` : ''}
                    ${useWoRMS && s.order ? `<p><strong>Ordem:</strong> ${s.order}</p>` : ''}
                    ${useWoRMS && s.class ? `<p><strong>Classe:</strong> ${s.class}</p>` : ''}
                    <p><strong>Fontes:</strong> ${useWoRMS ? 'WoRMS' : useOBIS ? 'OBIS' : 'Banco Científico'} | <strong>Brasil:</strong> SiBBr, ICMBio | <strong>Conservação:</strong> IUCN Red List</p>
                    
                    <div class="card-buttons">
                        ${scientificName ? `<button class="unified-button" data-sci-name="${scientificName}" data-species-name="${s['Species Name']}" data-worms-id="${s.wormsId || ''}">🌊📊 Dados Científicos</button>` : ''}
                    </div>
                </div>
            `;
            speciesContainer.appendChild(speciesCard);
        });

        document.querySelectorAll('.unified-button').forEach(button => {
            button.addEventListener('click', handleUnifiedButtonClick);
        });
    }

    // Função para buscar ocorrências reais no OBIS
    async function getSpeciesOccurrencesFromOBIS(scientificName) {
        try {
            const response = await fetch(`https://api.obis.org/v3/occurrence?scientificname=${encodeURIComponent(scientificName)}&size=50`);
            const data = await response.json();
            
            return data.results?.filter(occ => occ.decimalLatitude && occ.decimalLongitude)
                .map(occ => ({
                    lat: occ.decimalLatitude,
                    lng: occ.decimalLongitude,
                    location: occ.locality || 'Localização não especificada',
                    count: 1,
                    date: occ.eventDate,
                    depth: occ.minimumDepthInMeters
                })) || [];
        } catch (error) {
            console.error('Erro ao buscar ocorrências no OBIS:', error);
            return [];
        }
    }

    // Função removida - usando apenas dados científicos reais

    function createModal(speciesName, scientificName) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>🗺️ ${useWoRMS ? 'Dados WoRMS' : useOBIS ? 'Ocorrências OBIS' : 'Mapa de Ocorrências'} - ${speciesName}</h2>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div id="modal-map" class="modal-map"></div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        modal.querySelector('.close-modal').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
        
        return modal;
    }

    async function handleMapButtonClick(event, source = 'obis') {
        const button = event.target;
        const scientificName = button.dataset.sciName;
        const speciesName = button.dataset.speciesName;

        button.disabled = true;
        button.innerHTML = '⏳ Carregando dados OBIS...';

        try {
            const modal = createModal(speciesName, scientificName);
            
            const occurrences = await getSpeciesOccurrencesFromOBIS(scientificName);
            
            if (occurrences.length === 0) throw new Error('Nenhum registro de ocorrência encontrado no OBIS.');

            const map = L.map('modal-map').setView([20, 0], 2);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Dados: <a href="https://obis.org">OBIS</a>'
            }).addTo(map);

            setTimeout(() => {
                map.invalidateSize();
            }, 100);

            // Função para criar ícone de âncora personalizado
            function createAnchorIcon(speciesName) {
                const animalIcons = {
                    'salmão': '🎣', // Vara de pescar para peixes
                    'bacalhau': '🎣',
                    'pargo': '🎣',
                    'atum': '🎣',
                    'tubarão': '🦈', // Tubarão
                    'baleia': '🐳', // Baleia
                    'tartaruga': '🐢', // Tartaruga
                    'polvo': '🐙', // Polvo
                    'default': '⚓' // Âncora padrão
                };
                
                let icon = animalIcons.default;
                const nameLower = speciesName.toLowerCase();
                
                for (const [key, value] of Object.entries(animalIcons)) {
                    if (nameLower.includes(key)) {
                        icon = value;
                        break;
                    }
                }
                
                return L.divIcon({
                    html: `<div style="
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        width: 40px;
                        height: 40px;
                        border-radius: 50% 50% 50% 0;
                        border: 3px solid white;
                        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 18px;
                        transform: rotate(-45deg);
                        position: relative;
                    ">
                        <span style="transform: rotate(45deg);">${icon}</span>
                    </div>`,
                    className: 'custom-anchor-icon',
                    iconSize: [40, 40],
                    iconAnchor: [20, 35],
                    popupAnchor: [0, -35]
                });
            }

            occurrences.forEach(occ => {
                const customIcon = createAnchorIcon(speciesName);
                const marker = L.marker([occ.lat, occ.lng], { icon: customIcon }).addTo(map);
                marker.bindPopup(`
                    <div style="text-align: center; min-width: 180px;">
                        <h4 style="margin: 0 0 8px 0; color: #2d3748;">${speciesName}</h4>
                        <p style="margin: 4px 0; font-weight: bold;">📍 ${occ.location}</p>
                        ${occ.date ? `<p style="margin: 4px 0; color: #4a5568;">📅 ${new Date(occ.date).toLocaleDateString()}</p>` : ''}
                        ${occ.depth ? `<p style="margin: 4px 0; color: #4a5568;">🌊 ${occ.depth}m de profundidade</p>` : ''}
                        <p style="margin: 4px 0; font-size: 0.9em; color: #718096;">Fonte: OBIS</p>
                    </div>
                `);
            });

        } catch (error) {
            alert(`Erro ao carregar dados OBIS: ${error.message}`);
        } finally {
            button.disabled = false;
            button.innerHTML = '🌊 Ocorrências OBIS';
        }
    }

    async function handleUnifiedButtonClick(event) {
        const button = event.target;
        const scientificName = button.dataset.sciName;
        const speciesName = button.dataset.speciesName;
        const wormsId = button.dataset.wormsId;

        button.disabled = true;
        button.innerHTML = '⏳ Carregando dados científicos...';

        try {
            // Criar modal unificado
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>🌊📊 Dados Científicos - ${speciesName}</h2>
                        <button class="close-modal">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="unified-content">
                            <div class="taxonomy-section">
                                <h3>📊 Classificação Taxonômica (WoRMS)</h3>
                                <div id="taxonomy-data">Carregando...</div>
                            </div>
                            <div class="map-section">
                                <h3>🌊 Ocorrências Geográficas (OBIS)</h3>
                                <div id="unified-map" class="modal-map"></div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            
            modal.querySelector('.close-modal').addEventListener('click', () => {
                document.body.removeChild(modal);
            });
            
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    document.body.removeChild(modal);
                }
            });

            // Carregar dados WoRMS - buscar pelo nome científico se não tiver wormsId
            try {
                let wormsData = null;
                
                if (wormsId && wormsId !== '') {
                    // Usar wormsId se disponível
                    const wormsResponse = await fetch(`https://www.marinespecies.org/rest/AphiaRecordByAphiaID/${wormsId}`);
                    wormsData = await wormsResponse.json();
                } else {
                    // Buscar pelo nome científico
                    const searchResponse = await fetch(`https://www.marinespecies.org/rest/AphiaRecordsByName/${encodeURIComponent(scientificName)}?like=false&marine_only=true`);
                    const searchResults = await searchResponse.json();
                    if (searchResults && searchResults.length > 0) {
                        wormsData = searchResults[0];
                    }
                }
                
                if (wormsData) {
                    document.getElementById('taxonomy-data').innerHTML = `
                        <p><strong>Reino:</strong> ${wormsData.kingdom || 'N/A'}</p>
                        <p><strong>Filo:</strong> ${wormsData.phylum || 'N/A'}</p>
                        <p><strong>Classe:</strong> ${wormsData.class || 'N/A'}</p>
                        <p><strong>Ordem:</strong> ${wormsData.order || 'N/A'}</p>
                        <p><strong>Família:</strong> ${wormsData.family || 'N/A'}</p>
                        <p><strong>Gênero:</strong> ${wormsData.genus || 'N/A'}</p>
                        <p><strong>Espécie:</strong> ${wormsData.scientificname || wormsData.scientificName || 'N/A'}</p>
                        <p><strong>Status:</strong> ${wormsData.status || 'N/A'}</p>
                        ${wormsData.url ? `<p><strong>WoRMS:</strong> <a href="${wormsData.url}" target="_blank">Ver detalhes</a></p>` : ''}
                    `;
                } else {
                    document.getElementById('taxonomy-data').innerHTML = '<p style="color: #666; font-style: italic;">Buscando pelo nome científico no WoRMS...</p>';
                }
            } catch (error) {
                document.getElementById('taxonomy-data').innerHTML = '<p style="color: #666; font-style: italic;">Dados taxonômicos não encontrados no WoRMS</p>';
            }

            // Carregar dados OBIS
            const occurrences = await getSpeciesOccurrencesFromOBIS(scientificName);
            
            if (occurrences.length > 0) {
                const map = L.map('unified-map').setView([20, 0], 2);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Dados: <a href="https://obis.org">OBIS</a> & <a href="https://marinespecies.org">WoRMS</a>'
                }).addTo(map);

                setTimeout(() => {
                    map.invalidateSize();
                }, 100);

                // Função para criar ícone de âncora personalizado
                function createAnchorIcon(speciesName) {
                    const animalIcons = {
                        // Peixes
                        'salmão': '🎣', 'bacalhau': '🎣', 'pargo': '🎣', 'atum': '🎣', 'truta': '🎣',
                        'sardinha': '🐟', 'anchova': '🐟', 'cavala': '🐟', 'pescada': '🐟', 'linguado': '🐟',
                        'robalo': '🐟', 'dourada': '🐟', 'mero': '🐟', 'corvina': '🐟', 'bonito': '🐟',
                        'espadarte': '🗡️', 'marlim': '🗡️', 'peixe-espada': '🗡️',
                        'peixe-voador': '🐠', 'peixe-lua': '🌙', 'baiacu': '🐡',
                        // Tubarões e raias
                        'tubarão': '🦈', 'cação': '🦈', 'raia': '🐠', 'arraia': '🐠',
                        // Mamíferos marinhos
                        'baleia': '🐳', 'cachalote': '🐳', 'jubarte': '🐳', 'orca': '🐋',
                        'golfinho': '🐬', 'boto': '🐬', 'foca': '🦭', 'leão-marinho': '🦭', 'morsa': '🦭',
                        // Répteis
                        'tartaruga': '🐢',
                        // Cefalópodes
                        'polvo': '🐙', 'lula': '🦑', 'sépia': '🦑',
                        // Crustáceos
                        'lagosta': '🦞', 'caranguejo': '🦀', 'camarão': '🦐', 'lagostim': '🦞',
                        // Moluscos
                        'ostra': '🦪', 'mexilhão': '🦪', 'vieira': '🦪', 'amêijoa': '🦪',
                        // Outros
                        'enguia': '🐍', 'congro': '🐍', 'moreia': '🐍',
                        'água-viva': '🌊', 'estrela-do-mar': '⭐', 'ouriço-do-mar': '🔴',
                        'coral': '🪸', 'anêmona': '🌺',
                        'default': '⚓'
                    };
                    
                    let icon = animalIcons.default;
                    const nameLower = speciesName.toLowerCase();
                    
                    for (const [key, value] of Object.entries(animalIcons)) {
                        if (nameLower.includes(key)) {
                            icon = value;
                            break;
                        }
                    }
                    
                    return L.divIcon({
                        html: `<div style="
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            width: 40px;
                            height: 40px;
                            border-radius: 50% 50% 50% 0;
                            border: 3px solid white;
                            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            font-size: 18px;
                            transform: rotate(-45deg);
                            position: relative;
                        ">
                            <span style="transform: rotate(45deg);">${icon}</span>
                        </div>`,
                        className: 'custom-anchor-icon',
                        iconSize: [40, 40],
                        iconAnchor: [20, 35],
                        popupAnchor: [0, -35]
                    });
                }

                occurrences.forEach(occ => {
                    const customIcon = createAnchorIcon(speciesName);
                    const marker = L.marker([occ.lat, occ.lng], { icon: customIcon }).addTo(map);
                    
                    // Determinar época/estação baseada na data
                    let season = '';
                    let seasonIcon = '';
                    if (occ.date) {
                        const month = new Date(occ.date).getMonth() + 1;
                        if (month >= 12 || month <= 2) {
                            season = 'Verão';
                            seasonIcon = '☀️';
                        } else if (month >= 3 && month <= 5) {
                            season = 'Outono';
                            seasonIcon = '🍂';
                        } else if (month >= 6 && month <= 8) {
                            season = 'Inverno';
                            seasonIcon = '❄️';
                        } else {
                            season = 'Primavera';
                            seasonIcon = '🌸';
                        }
                    }
                    
                    // Determinar zona de profundidade e habitat
                    let depthZone = '';
                    let habitat = '';
                    let reason = '';
                    
                    if (occ.depth) {
                        const depth = parseFloat(occ.depth);
                        if (depth <= 200) {
                            depthZone = 'Zona Eufótica';
                            habitat = 'Rica em luz solar e plâncton';
                            reason = 'Alimentação e reprodução';
                        } else if (depth <= 1000) {
                            depthZone = 'Zona Disfótica';
                            habitat = 'Luz solar limitada';
                            reason = 'Migração vertical ou caça';
                        } else if (depth <= 4000) {
                            depthZone = 'Zona Afótica';
                            habitat = 'Sem luz solar';
                            reason = 'Habitat permanente ou migração';
                        } else {
                            depthZone = 'Zona Abissal';
                            habitat = 'Extrema pressão';
                            reason = 'Adaptação a ambiente extremo';
                        }
                    } else {
                        depthZone = 'Zona Superficial';
                        habitat = 'Águas costeiras ou superficiais';
                        reason = 'Alimentação, reprodução ou migração';
                    }
                    
                    marker.bindPopup(`
                        <div style="text-align: left; min-width: 280px; max-width: 320px;">
                            <h4 style="margin: 0 0 12px 0; color: #2d3748; text-align: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">${speciesName}</h4>
                            
                            <div style="margin-bottom: 10px;">
                                <p style="margin: 4px 0; font-weight: bold; color: #2b6cb0;">📍 <strong>Localização:</strong></p>
                                <p style="margin: 2px 0 8px 20px; color: #4a5568;">${occ.location}</p>
                            </div>
                            
                            ${occ.date ? `
                            <div style="margin-bottom: 10px;">
                                <p style="margin: 4px 0; font-weight: bold; color: #2b6cb0;">${seasonIcon} <strong>Época:</strong></p>
                                <p style="margin: 2px 0 4px 20px; color: #4a5568;">${new Date(occ.date).toLocaleDateString()} (${season})</p>
                                <p style="margin: 2px 0 8px 20px; font-size: 0.9em; color: #718096; font-style: italic;">Período típico para esta região</p>
                            </div>
                            ` : ''}
                            
                            <div style="margin-bottom: 10px;">
                                <p style="margin: 4px 0; font-weight: bold; color: #2b6cb0;">🌊 <strong>Profundidade:</strong></p>
                                <p style="margin: 2px 0 4px 20px; color: #4a5568;">${occ.depth ? `${occ.depth}m` : 'Superficial (0-10m)'}</p>
                                <p style="margin: 2px 0 4px 20px; font-size: 0.9em; color: #2d5016; font-weight: 500;">${depthZone}</p>
                                <p style="margin: 2px 0 8px 20px; font-size: 0.85em; color: #718096; font-style: italic;">${habitat}</p>
                            </div>
                            
                            <div style="margin-bottom: 10px;">
                                <p style="margin: 4px 0; font-weight: bold; color: #2b6cb0;">🎯 <strong>Motivo da Presença:</strong></p>
                                <p style="margin: 2px 0 8px 20px; color: #4a5568; font-size: 0.9em;">${reason}</p>
                            </div>
                            
                            <div style="border-top: 1px solid #e2e8f0; padding-top: 8px; margin-top: 12px;">
                                <p style="margin: 0; font-size: 0.8em; color: #718096; text-align: center;">📊 Dados científicos: OBIS</p>
                            </div>
                        </div>
                    `);
                });
            } else {
                document.getElementById('unified-map').innerHTML = '<p style="text-align: center; padding: 2rem; color: #666;">Nenhuma ocorrência encontrada no OBIS</p>';
            }

        } catch (error) {
            alert(`Erro ao carregar dados científicos: ${error.message}`);
        } finally {
            button.disabled = false;
            button.innerHTML = '🌊📊 Dados Científicos';
        }
    }

    // Variável para categoria atual
    let currentCategory = 'all';

    // Função para filtrar por categoria
    function filterByCategory(category) {
        currentCategory = category;
        
        // Atualizar botões ativos
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-category="${category}"]`).classList.add('active');
        
        // Filtrar espécies
        let filteredSpecies;
        if (category === 'all') {
            filteredSpecies = mockSpecies;
        } else {
            filteredSpecies = speciesByCategory[category] || [];
        }
        
        displaySpecies(filteredSpecies);
        updateSpeciesCount(filteredSpecies.length);
    }

    // Função para mostrar resumo das categorias
    function showCategorySummary() {
        const summary = Object.entries(speciesByCategory).map(([category, species]) => {
            const categoryNames = {
                'peixes': 'Peixes',
                'mamiferos': 'Mamíferos Marinhos', 
                'repteis': 'Répteis Marinhos',
                'cefalopodes': 'Cefalópodes',
                'crustaceos': 'Crustáceos',
                'moluscos': 'Moluscos',
                'outros': 'Outros Invertebrados'
            };
            return `${categoryNames[category]}: ${species.length} espécies`;
        }).join(' | ');
        
        console.log('📊 Resumo das Categorias:', summary);
        console.log('🌊 Total de espécies:', mockSpecies.length);
    }

    // Inicializar botões de categoria
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.target.dataset.category;
            filterByCategory(category);
        });
    });

    // Sistema de busca
    searchButton.addEventListener('click', () => {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            fetchSpecies(searchTerm);
        } else {
            filterByCategory(currentCategory);
        }
    });
    
    searchInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            const searchTerm = searchInput.value.trim();
            if (searchTerm) {
                fetchSpecies(searchTerm);
            } else {
                filterByCategory(currentCategory);
            }
        }
    });

    // Carregar espécies iniciais após preloader
    setTimeout(() => {
        filterByCategory('all');
        showCategorySummary();
    }, 2500);
});