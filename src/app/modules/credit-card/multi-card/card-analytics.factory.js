(function(){
'use strict';
angular.module('creditCard.multiCard').factory('CardAnalyticsFactory',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
return{getCardAnalytics:function(cardId){
var url=API_ENDPOINTS.CARD_ANALYTICS.replace(':cardId',cardId);
return $http.get(url).then(function(response){
var analytics={cardId:cardId,totalSpend:response.data.totalSpend||0,categoryBreakdown:response.data.categoryBreakdown||[],usagePercentage:response.data.usagePercentage||0,monthlyTrend:response.data.monthlyTrend||[]};
return analytics;
}).catch(function(error){
return $q.reject(error);
});
}};
}]);
})();