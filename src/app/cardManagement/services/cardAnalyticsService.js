(function(){
'use strict';
angular.module('cardManagement').service('CardAnalyticsService',['$q','$timeout',function($q,$timeout){
const self=this;
const mockAnalytics={
c1:{cardId:'c1',monthlySpend:2050,categoryBreakdown:[{category:'Food & Dining',amount:800},{category:'Shopping',amount:1250}]},
c2:{cardId:'c2',monthlySpend:2970,categoryBreakdown:[{category:'Fuel',amount:1500},{category:'Utilities',amount:1470}]},
c3:{cardId:'c3',monthlySpend:4500,categoryBreakdown:[{category:'Travel',amount:3000},{category:'Entertainment',amount:1500}]}
};
self.getCardSpendAnalysis=function(cardId){
const deferred=$q.defer();
$timeout(function(){
const analytics=mockAnalytics[cardId]||{cardId:cardId,monthlySpend:0,categoryBreakdown:[]};
deferred.resolve(analytics);
},200);
return deferred.promise;
};
}]);
})();