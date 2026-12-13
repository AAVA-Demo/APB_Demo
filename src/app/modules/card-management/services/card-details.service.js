(function(){
'use strict';
angular.module('cardManagementModule').factory('CardDetailsService',['$http','$q','$cacheFactory','AuthService',function($http,$q,$cacheFactory,AuthService){
var cache=$cacheFactory('cardDetailsCache');
var service={getCardDetail:getCardDetail};
return service;
function getCardDetail(cardId){
var deferred=$q.defer();
var cached=cache.get(cardId);
if(cached){
deferred.resolve(cached);
return deferred.promise;
}
var token=AuthService.getToken();
$http.get('/api/cards/'+cardId,{headers:{Authorization:'Bearer '+token}}).then(function(response){
cache.put(cardId,response.data);
deferred.resolve(response.data);
},function(error){
if(error.status===404||error.status===0){
var mockDetail={cardId:cardId,cardNumber:'**** '+cardId.substring(1),cardType:'Visa',cardName:'Mock Card',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8000,dueDate:'2025-02-15',minimumDue:1500,recentTransactions:[{transactionId:'t1',amount:250,category:'Food & Dining',date:'2025-01-10',description:'Restaurant'},{transactionId:'t2',amount:1200,category:'Shopping',date:'2025-01-08',description:'Electronics'},{transactionId:'t3',amount:500,category:'Fuel',date:'2025-01-05',description:'Gas Station'},{transactionId:'t4',amount:800,category:'Entertainment',date:'2025-01-03',description:'Movie Tickets'},{transactionId:'t5',amount:350,category:'Utilities',date:'2025-01-01',description:'Internet Bill'}]};
cache.put(cardId,mockDetail);
deferred.resolve(mockDetail);
}else{
deferred.reject(error);
}
});
return deferred.promise;
}
}]);
})();