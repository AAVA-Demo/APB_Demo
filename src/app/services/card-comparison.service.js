(function(){
'use strict';
angular.module('creditCardApp').service('CardComparisonService',['$http','$q',function($http,$q){
this.getCardSpendAnalysis=function(cardId){
return $http.get('/api/cards/'+cardId+'/spend-analysis').then(function(response){
var data=response.data;
return{
cardId:data.cardId,
monthlySpend:data.monthlySpend||0,
categoryBreakdown:data.categoryBreakdown||[],
utilizationPercentage:data.utilizationPercentage||0,
transactionCount:data.transactionCount||0
};
},function(error){
return $q.reject(error);
});
};
this.compareCards=function(cardIds){
return $http.post('/api/cards/compare',{cardIds:cardIds}).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();