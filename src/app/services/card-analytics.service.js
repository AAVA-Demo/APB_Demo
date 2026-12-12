(function(){
'use strict';
angular.module('creditCardApp').service('CardAnalyticsService',['$http','$q',CardAnalyticsService]);
function CardAnalyticsService($http,$q){
var self=this;
var API_BASE='/api/cards';
self.getCardAnalytics=function(cardId){
var deferred=$q.defer();
$http.get(API_BASE+'/'+cardId+'/analytics').then(function(response){
var data=response.data;
var analytics={
cardId:cardId,
monthlySpend:data.monthlySpend||0,
monthlyTrend:data.monthlyTrend||[],
utilizationPercentage:data.utilizationPercentage||0
};
deferred.resolve(analytics);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}
})();