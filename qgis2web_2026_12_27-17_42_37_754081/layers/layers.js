var wms_layers = [];


        var lyr_ESRIStandard_0 = new ol.layer.Tile({
            'title': 'ESRI Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_PetaTingkatBahayaErosi_1 = new ol.format.GeoJSON();
var features_PetaTingkatBahayaErosi_1 = format_PetaTingkatBahayaErosi_1.readFeatures(json_PetaTingkatBahayaErosi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PetaTingkatBahayaErosi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PetaTingkatBahayaErosi_1.addFeatures(features_PetaTingkatBahayaErosi_1);
var lyr_PetaTingkatBahayaErosi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PetaTingkatBahayaErosi_1, 
                style: style_PetaTingkatBahayaErosi_1,
                popuplayertitle: 'Peta Tingkat Bahaya Erosi',
                interactive: true,
    title: 'Peta Tingkat Bahaya Erosi<br />\
    <img src="styles/legend/PetaTingkatBahayaErosi_1_0.png" /> Erosi Berat<br />\
    <img src="styles/legend/PetaTingkatBahayaErosi_1_1.png" /> Erosi Ringan<br />\
    <img src="styles/legend/PetaTingkatBahayaErosi_1_2.png" /> Erosi Sangat Berat<br />\
    <img src="styles/legend/PetaTingkatBahayaErosi_1_3.png" /> Erosi Sangat Ringan<br />\
    <img src="styles/legend/PetaTingkatBahayaErosi_1_4.png" /> Erosi Sedang<br />\
    <img src="styles/legend/PetaTingkatBahayaErosi_1_5.png" /> <br />' });

lyr_ESRIStandard_0.setVisible(true);lyr_PetaTingkatBahayaErosi_1.setVisible(true);
var layersList = [lyr_ESRIStandard_0,lyr_PetaTingkatBahayaErosi_1];
lyr_PetaTingkatBahayaErosi_1.set('fieldAliases', {'fid': 'fid', 'Nilai': 'Nilai', 'Keterangan_TBE': 'Keterangan_TBE', });
lyr_PetaTingkatBahayaErosi_1.set('fieldImages', {'fid': 'TextEdit', 'Nilai': 'Range', 'Keterangan_TBE': 'TextEdit', });
lyr_PetaTingkatBahayaErosi_1.set('fieldLabels', {'fid': 'inline label - always visible', 'Nilai': 'inline label - always visible', 'Keterangan_TBE': 'inline label - always visible', });
lyr_PetaTingkatBahayaErosi_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'multiply';
});