import { getAllRoutes, getRoutesByRegion, getRoutesBySeason, getListOfRegions, getListOfSeasons } from '../../models/model.js';

export default async (req, res) => {
    const regions = await getListOfRegions();
    const seasons = await getListOfSeasons();

    const { region, season } = req.query;

    let routes = await getAllRoutes();

    if (region && region !== 'all') {
        routes = await getRoutesByRegion(region);
    }

    if (season && season !== 'all') {
        if (region && region !== 'all') {
            // Both filters: filter the already region-filtered results by season
            routes = routes.filter(route => route.bestSeason.toLowerCase() === season.toLowerCase());
        } else {
            // Season only
            routes = await getRoutesBySeason(season);
        }
    }

    res.render('routes/list', {
        title: 'Scenic Train Routes',
        regions,
        routes,
        seasons
    });
};