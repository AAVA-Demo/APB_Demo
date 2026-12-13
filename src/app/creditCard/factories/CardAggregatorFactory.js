(function(){
'use strict';
angular.module('creditCardModule').factory('CardAggregatorFactory',['CreditCardService','$q',function(CreditCardService,$q){
return{
aggregateCards:function(){
return CreditCardService.getAllCards().then(function(cards){
return cards.map(function(card){
var utilization=card.creditLimit>0?(card.outstandingAmount/card.creditLimit*100).toFixed(2):0;
return angular.extend({},card,{utilization:utilization});
});
}).catch(function(error){
return $q.reject(error);
});
}
};
}]);
})();