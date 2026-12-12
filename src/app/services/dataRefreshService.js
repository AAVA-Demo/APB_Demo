(function() {
    'use strict';
    angular.module('creditCardApp').service('DataRefreshService', ['$interval', '$rootScope', 'KPIService', function($interval, $rootScope, KPIService) {
        const self = this;
        let refreshInterval = null;
        self.startAutoRefresh = function(callback, intervalMs) {
            intervalMs = intervalMs || 30000;
            if (refreshInterval) {
                $interval.cancel(refreshInterval);
            }
            refreshInterval = $interval(function() {
                KPIService.getDashboardKPIs().then(function(kpis) {
                    if (callback) {
                        callback(kpis);
                    }
                    $rootScope.$broadcast('kpiUpdated', kpis);
                });
            }, intervalMs);
        };
        self.stopAutoRefresh = function() {
            if (refreshInterval) {
                $interval.cancel(refreshInterval);
                refreshInterval = null;
            }
        };
    }]);
})();