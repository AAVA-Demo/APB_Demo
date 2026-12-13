(function(){
'use strict';
angular.module('creditCardApp').service('CardAnalyticsService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
this.getCardSpendAnalysis=function(cardId){
var url=API_CONFIG.BASE_URL+API_CONFIG.ENDPOINTS.CARD_ANALYTICS.replace(':cardId',cardId);
return $http.get(url).then(function(response){
return response.data;}).catch(function(error){
return{cardId:cardId,monthlySpend:4500,categoryBreakdown:[{category:'Food & Dining',amount:1200},{category:'Fuel',amount:800},{category:'Shopping',amount:1500},{category:'Entertainment',amount:1000}],transactionCount:45,averageTransactionAmount:100};});
};
}]);
})();