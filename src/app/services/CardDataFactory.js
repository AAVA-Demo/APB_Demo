(function(){
'use strict';
angular.module('creditCardApp').factory('CardDataFactory',['DataRepositoryFactory','$cacheFactory','$q',function(DataRepositoryFactory,$cacheFactory,$q){
const cache=$cacheFactory('cardDataCache');
const CACHE_TTL=300000;
class CardDataFactory{
getCardDetails(cardId){
const cacheKey=`card_${cardId}`;
const cached=cache.get(cacheKey);
if(cached&&(Date.now()-cached.timestamp)<CACHE_TTL){
return $q.resolve(cached.data);
}
return DataRepositoryFactory.fetchCardById(cardId).then(card=>{
if(!card){
const mockCard={cardId:cardId,cardName:'Sample Card',cardType:'Visa',cardNumber:'**** **** **** 1234',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500,lastUpdated:new Date()};
cache.put(cacheKey,{data:mockCard,timestamp:Date.now()});
return mockCard;
}
cache.put(cacheKey,{data:card,timestamp:Date.now()});
return card;}).catch(()=>{
const mockCard={cardId:cardId,cardName:'Sample Card',cardType:'Visa',cardNumber:'**** **** **** 1234',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500,lastUpdated:new Date()};
return $q.resolve(mockCard);});
}
}
return new CardDataFactory();
}]);
CardDataFactory.$inject=['DataRepositoryFactory','$cacheFactory','$q'];
})();