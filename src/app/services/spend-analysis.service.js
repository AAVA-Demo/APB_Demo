(function(){
'use strict';
angular.module('creditCardApp').service('SpendAnalysisService',['$http','$q','API_CONFIG',SpendAnalysisService]);
function SpendAnalysisService($http,$q,API_CONFIG){
var vm=this;
vm.getCardSpend=getCardSpend;
vm.compareCards=compareCards;
function getCardSpend(cardId){
var deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/analytics/card/'+cardId+'/spend').then(function(response){
deferred.resolve(response.data);
},function(error){
var mockSpend={cardId:cardId,monthlySpend:1523.45,categoryBreakdown:{'Food & Dining':450.23,'Fuel':230.50,'Shopping':542.72,'Travel':0,'Entertainment':150.00,'Utilities':100.00,'Healthcare':0,'Education':0,'Miscellaneous':50.00}};
deferred.resolve(mockSpend);
});
return deferred.promise;
}
function compareCards(cardIds){
var deferred=$q.defer();
$http.post(API_CONFIG.baseUrl+'/analytics/cards/compare',{cardIds:cardIds}).then(function(response){
deferred.resolve(response.data);
},function(error){
var mockComparison=cardIds.map(function(id,idx){
return{cardId:id,monthlySpend:1500+(idx*200),categoryBreakdown:{'Food & Dining':450,'Fuel':230,'Shopping':542,'Travel':0,'Entertainment':150,'Utilities':100,'Healthcare':0,'Education':0,'Miscellaneous':50}};
});
deferred.resolve(mockComparison);
});
return deferred.promise;
}
}
})();