(function(){
'use strict';
angular.module('creditCardApp').factory('SpendAnalysisFactory',['$http','$q',function($http,$q){
return{
calculateCardSpend:function(cardId){
var deferred=$q.defer();
$http.get('/api/cards/'+cardId+'/spend').then(function(response){
var data=response.data;
var spend={
cardId:cardId,
currentMonthSpend:data.currentMonthSpend||0,
lastMonthSpend:data.lastMonthSpend||0,
yearToDateSpend:data.yearToDateSpend||0,
topCategory:data.topCategory||'N/A',
transactionCount:data.transactionCount||0
};
deferred.resolve(spend);
},function(error){
deferred.resolve({
cardId:cardId,
currentMonthSpend:0,
lastMonthSpend:0,
yearToDateSpend:0,
topCategory:'N/A',
transactionCount:0
});
});
return deferred.promise;
}
};
}]);
})();