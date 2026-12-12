(function(){
'use strict';
angular.module('creditCardApp').service('CardSpendAnalysisService',['$http','$q','AuthService',function($http,$q,AuthService){
var self=this;
self.calculateCardSpend=function(cards){
var token=AuthService.getToken();
var promises=cards.map(function(card){
return $http({
method:'GET',
url:'/api/cards/'+card.cardId+'/spend',
headers:{'Authorization':'Bearer '+token}
}).then(function(response){
card.spendSummary=response.data;
return card;
}).catch(function(){
card.spendSummary={monthlySpend:0,categoryBreakdown:[],transactionCount:0,lastTransactionDate:null};
return card;
});
});
return $q.all(promises);
};
}]);
})();