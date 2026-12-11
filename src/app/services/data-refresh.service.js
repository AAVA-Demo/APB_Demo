(function(){
'use strict';
class DataRefreshService{
constructor($interval,KpiDataService){
this.$interval=$interval;
this.KpiDataService=KpiDataService;
this.refreshInterval=null;
}
startAutoRefresh(callback,intervalMs){
var self=this;
if(self.refreshInterval){
self.$interval.cancel(self.refreshInterval);
}
self.refreshInterval=self.$interval(function(){
self.KpiDataService.getKpiData().then(function(kpi){
if(callback){
callback(kpi);
}
});
},intervalMs||30000);
}
stopAutoRefresh(){
if(this.refreshInterval){
this.$interval.cancel(this.refreshInterval);
this.refreshInterval=null;
}
}
}
DataRefreshService.$inject=['$interval','KpiDataService'];
angular.module('creditCardApp').service('DataRefreshService',DataRefreshService);
})();