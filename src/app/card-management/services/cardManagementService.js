(function(){
'use strict';
angular.module('cardManagement.module')
.factory('cardManagementService',['$http','$q',function($http,$q){
return{
getAllCards:function(userId){
return $http.get('/api/cards',{params:{userId:userId}})
.then(function(response){
return response.data;
})
.catch(function(){
return[];
});
},
getCardSpendAnalysis:function(cardId){
return $http.get('/api/cards/'+cardId+'/spend-analysis')
.then(function(response){
return response.data;
})
.catch(function(){
return{
cardId:cardId,
period:'',
totalSpend:0,
categoryBreakdown:[],
transactionCount:0,
averageTransactionAmount:0
};
});
}
};
}]);
})();