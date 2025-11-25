ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:22172").setExtent([326137.894229, 3757996.817142, 5288398.310895, 6321147.858809]);
var wms_layers = [];


        var lyr_ESRINationalGeographic_0 = new ol.layer.Tile({
            'title': 'ESRI National Geographic',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://services.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_InterconectadoelctrArg_1 = new ol.format.GeoJSON();
var features_InterconectadoelctrArg_1 = format_InterconectadoelctrArg_1.readFeatures(json_InterconectadoelctrArg_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:22172'});
var jsonSource_InterconectadoelctrArg_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InterconectadoelctrArg_1.addFeatures(features_InterconectadoelctrArg_1);
var lyr_InterconectadoelctrArg_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InterconectadoelctrArg_1, 
                style: style_InterconectadoelctrArg_1,
                popuplayertitle: 'Interconectado eléctr.(Arg.)',
                interactive: true,
    title: 'Interconectado eléctr.(Arg.)<br />\
    <img src="styles/legend/InterconectadoelctrArg_1_0.png" /> 500<br />\
    <img src="styles/legend/InterconectadoelctrArg_1_1.png" /> 330<br />\
    <img src="styles/legend/InterconectadoelctrArg_1_2.png" /> 132<br />' });
var format_ParqueselicosArg_2 = new ol.format.GeoJSON();
var features_ParqueselicosArg_2 = format_ParqueselicosArg_2.readFeatures(json_ParqueselicosArg_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:22172'});
var jsonSource_ParqueselicosArg_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ParqueselicosArg_2.addFeatures(features_ParqueselicosArg_2);
var lyr_ParqueselicosArg_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ParqueselicosArg_2, 
                style: style_ParqueselicosArg_2,
                popuplayertitle: 'Parques eólicos (Arg.)',
                interactive: true,
                title: '<img src="styles/legend/ParqueselicosArg_2.png" /> Parques eólicos (Arg.)'
            });

lyr_ESRINationalGeographic_0.setVisible(true);lyr_InterconectadoelctrArg_1.setVisible(true);lyr_ParqueselicosArg_2.setVisible(true);
var layersList = [lyr_ESRINationalGeographic_0,lyr_InterconectadoelctrArg_1,lyr_ParqueselicosArg_2];
lyr_InterconectadoelctrArg_1.set('fieldAliases', {'nombre': 'nombre', 'propiedad': 'propiedad', 'concesion': 'concesion', 'tension': 'tension', });
lyr_ParqueselicosArg_2.set('fieldAliases', {'nombre': 'nombre', 'tecnologia': 'tecnologia', 'departamen': 'departamen', 'provincia': 'provincia', 'sistema': 'sistema', 'fuente': 'fuente', });
lyr_InterconectadoelctrArg_1.set('fieldImages', {'nombre': 'TextEdit', 'propiedad': 'TextEdit', 'concesion': 'TextEdit', 'tension': 'TextEdit', });
lyr_ParqueselicosArg_2.set('fieldImages', {'nombre': 'TextEdit', 'tecnologia': 'TextEdit', 'departamen': 'TextEdit', 'provincia': 'TextEdit', 'sistema': 'TextEdit', 'fuente': 'TextEdit', });
lyr_InterconectadoelctrArg_1.set('fieldLabels', {'nombre': 'inline label - always visible', 'propiedad': 'no label', 'concesion': 'no label', 'tension': 'no label', });
lyr_ParqueselicosArg_2.set('fieldLabels', {'nombre': 'inline label - always visible', 'tecnologia': 'no label', 'departamen': 'no label', 'provincia': 'no label', 'sistema': 'no label', 'fuente': 'no label', });
lyr_ParqueselicosArg_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});