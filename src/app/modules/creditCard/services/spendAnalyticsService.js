(function(){
'use strict';
angular.module('creditCardModule').factory('SpendAnalyticsService',['ApiGatewayService','CardSpendTrend','$q',function(ApiGatewayService,CardSpendTrend,$q){
var service={};
service.getCardWiseSpend=function(params){
return ApiGatewayService.get('/cards/spend',params).then(function(data){
var trends=(data.trends||[]).map(function(trendData){
return new CardSpendTrend(trendData);
});
return trends;
}).catch(function(error){
console.error('Error fetching card-wise spend:',error);
return $q.reject(error);
});
};
service.getCardSpendTrend=function(cardId,months){
return ApiGatewayService.get('/cards/'+cardId+'/spend-trend',{months:months||6}).then(function(data){
var trends=(data.trends||[]).map(function(trendData){
return new CardSpendTrend(trendData);
});
return trends;
}).catch(function(error){
console.error('Error fetching card spend trend:',error);
return $q.reject(error);
});
};
return service;
}]);
})();