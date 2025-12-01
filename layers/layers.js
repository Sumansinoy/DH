var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_query_1 = new ol.format.GeoJSON();
var features_query_1 = format_query_1.readFeatures(json_query_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_query_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_query_1.addFeatures(features_query_1);
var lyr_query_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_query_1, 
                style: style_query_1,
                popuplayertitle: 'query',
                interactive: true,
    title: 'query<br />\
    <img src="styles/legend/query_1_0.png" /> 3.6 - 4.4<br />\
    <img src="styles/legend/query_1_1.png" /> 4.4 - 7.7<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_query_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_query_1];
lyr_query_1.set('fieldAliases', {'time': 'time', 'latitude': 'latitude', 'longitude': 'longitude', 'depth': 'depth', 'mag': 'mag', 'magType': 'magType', 'nst': 'nst', 'gap': 'gap', 'dmin': 'dmin', 'rms': 'rms', 'net': 'net', 'id': 'id', 'updated': 'updated', 'place': 'place', 'type': 'type', 'horizontalError': 'horizontalError', 'depthError': 'depthError', 'magError': 'magError', 'magNst': 'magNst', 'status': 'status', 'locationSource': 'locationSource', 'magSource': 'magSource', });
lyr_query_1.set('fieldImages', {'time': 'DateTime', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'depth': 'TextEdit', 'mag': 'TextEdit', 'magType': 'TextEdit', 'nst': 'Range', 'gap': 'TextEdit', 'dmin': 'TextEdit', 'rms': 'TextEdit', 'net': 'TextEdit', 'id': 'TextEdit', 'updated': 'DateTime', 'place': 'TextEdit', 'type': 'TextEdit', 'horizontalError': 'TextEdit', 'depthError': 'TextEdit', 'magError': 'TextEdit', 'magNst': 'Range', 'status': 'TextEdit', 'locationSource': 'TextEdit', 'magSource': 'TextEdit', });
lyr_query_1.set('fieldLabels', {'time': 'inline label - visible with data', 'latitude': 'inline label - visible with data', 'longitude': 'inline label - visible with data', 'depth': 'inline label - visible with data', 'mag': 'inline label - visible with data', 'magType': 'inline label - visible with data', 'nst': 'inline label - visible with data', 'gap': 'inline label - visible with data', 'dmin': 'inline label - visible with data', 'rms': 'inline label - visible with data', 'net': 'inline label - visible with data', 'id': 'inline label - visible with data', 'updated': 'inline label - visible with data', 'place': 'inline label - visible with data', 'type': 'inline label - visible with data', 'horizontalError': 'inline label - visible with data', 'depthError': 'inline label - visible with data', 'magError': 'inline label - visible with data', 'magNst': 'inline label - visible with data', 'status': 'inline label - visible with data', 'locationSource': 'inline label - visible with data', 'magSource': 'inline label - visible with data', });
lyr_query_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});