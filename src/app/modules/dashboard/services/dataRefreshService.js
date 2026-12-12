(function(){
'use strict';
angular.module('dashboardModule')
.service('DataRefreshService',['$interval','CardDataService','KPIService',function($interval,CardDataService,KPIService){
const self=this;
let pollingPromise=null;
self.startPolling=function(userId,callback){
if(pollingPromise){
$interval.cancel(pollingPromise);
}
pollingPromise=$interval(function(){
CardDataService.getCardSummary(userId).then(function(cardSummaries){
const kpis=KPIService.calculateKPIs(cardSummaries);
if(callback){
callback(kpis);
}
}).catch(function(err){
console.error('Polling error:',err);
});
},30000);
};
self.stopPolling=function(){
if(pollingPromise){
$interval.cancel(pollingPromise);
pollingPromise=null;
}
};
}]);
})();