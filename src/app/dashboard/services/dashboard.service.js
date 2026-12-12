(function(){
'use strict';
angular.module('dashboardModule').service('DashboardService',['DashboardApiFactory','$q',function(DashboardApiFactory,$q){
var self=this;
var cache={data:null,timestamp:null,ttl:120000};
self.loadDashboardData=function(userId){
var now=Date.now();
if(cache.data&&cache.timestamp&&(now-cache.timestamp)<cache.ttl){
return $q.resolve(cache.data);
}
var kpisPromise=DashboardApiFactory.fetchKPIs(userId);
var cardsPromise=DashboardApiFactory.fetchCardsSummary(userId);
return $q.all([kpisPromise,cardsPromise]).then(function(results){
var dashboardData={kpiSummary:results[0],cards:results[1],totalCards:results[1].length};
cache.data=dashboardData;
cache.timestamp=Date.now();
return dashboardData;
});
};
self.clearCache=function(){
cache.data=null;
cache.timestamp=null;
};
}]);
})();