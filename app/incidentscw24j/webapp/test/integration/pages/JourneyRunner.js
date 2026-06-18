sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ns/incidentscw24j/test/integration/pages/IncidentsList",
	"ns/incidentscw24j/test/integration/pages/IncidentsObjectPage"
], function (JourneyRunner, IncidentsList, IncidentsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ns/incidentscw24j') + '/test/flpSandbox.html#nsincidentscw24j-tile',
        pages: {
			onTheIncidentsList: IncidentsList,
			onTheIncidentsObjectPage: IncidentsObjectPage
        },
        async: true
    });

    return runner;
});

