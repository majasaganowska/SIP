var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_Ortofotomapa_1 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://mapy.geoportal.gov.pl/wss/service/PZGIK/ORTO/WMS/StandardResolution",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Raster",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Ortofotomapa',
                            popuplayertitle: 'Ortofotomapa',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Ortofotomapa_1, 0]);
var format_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2 = new ol.format.GeoJSON();
var features_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2 = format_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2.readFeatures(json_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2.addFeatures(features_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2);
var lyr_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2, 
                style: style_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2,
                popuplayertitle: 'Różnica procentowych udziałów przebiegu rzeki w oczkach siatki heksagonów między bazą VMap a sceną satelitarną Sentinel',
                interactive: true,
    title: 'Różnica procentowych udziałów przebiegu rzeki w oczkach siatki heksagonów między bazą VMap a sceną satelitarną Sentinel<br />\
    <img src="styles/legend/RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2_0.png" /> 0 - 8<br />\
    <img src="styles/legend/RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2_1.png" /> 8 - 21<br />\
    <img src="styles/legend/RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2_2.png" /> 21 - 35<br />\
    <img src="styles/legend/RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2_3.png" /> 35 - 51<br />\
    <img src="styles/legend/RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2_4.png" /> 51 - 70<br />\
    <img src="styles/legend/RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2_5.png" /> 70 - 100<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_Ortofotomapa_1.setVisible(true);lyr_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Ortofotomapa_1,lyr_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2];
lyr_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2.set('fieldAliases', {'Id': 'Id', 'GRID_ID': 'GRID_ID', 'PERCENTA_4': 'PERCENTA_4', 'PERCENTA_3': 'PERCENTA_3', 'PERCENTA_2': 'PERCENTA_2', 'Różnica procentowego pokrycia w oczku siatki': 'Różnica procentowego pokrycia w oczku siatki', 'Field3': 'Field3', });
lyr_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2.set('fieldImages', {'Id': 'Range', 'GRID_ID': 'TextEdit', 'PERCENTA_4': 'TextEdit', 'PERCENTA_3': 'TextEdit', 'PERCENTA_2': 'TextEdit', 'Różnica procentowego pokrycia w oczku siatki': 'TextEdit', 'Field3': 'TextEdit', });
lyr_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2.set('fieldLabels', {'Id': 'hidden field', 'GRID_ID': 'hidden field', 'PERCENTA_4': 'hidden field', 'PERCENTA_3': 'hidden field', 'PERCENTA_2': 'hidden field', 'Różnica procentowego pokrycia w oczku siatki': 'header label - always visible', 'Field3': 'hidden field', });
lyr_RnicaprocentowychudziawprzebiegurzekiwoczkachsiatkiheksagonwmidzybazVMapascensatelitarnSentinel_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});