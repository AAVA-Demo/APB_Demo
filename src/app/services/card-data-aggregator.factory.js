(function(){
'use strict';
angular.module('creditCardApp').factory('CardDataAggregatorFactory',['$resource','$q',function($resource,$q){
const apiEndpoint='/api/cards/:userId';
const CardResource=$resource(apiEndpoint,{userId:'@userId'},{query:{method:'GET',isArray:true}});
const mockCards=function(userId){
const cards=[];
for(let i=1;i<=5;i++){
cards.push({
cardId:'c'+i,
cardNumber:'**** **** **** '+String(1230+i).padStart(4,'0'),
cardHolderName:'John Doe',
bankName:'Bank '+String.fromCharCode(64+i),
cardType:['Visa','MasterCard','Amex'][i%3],
totalLimit:5000*i,
availableCredit:3000*i,
outstandingAmount:2000*i,
monthlySpend:1500*i,
lastUpdated:new Date()
});
}
return cards;
};
return{
getCards:function(userId){
const deferred=$q.defer();
deferred.resolve(mockCards(userId));
return deferred.promise;
}
};
}]);
})();