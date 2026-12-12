(function(){
'use strict';
angular.module('creditCardDashboard').factory('CreditCardDataFactory',CreditCardDataFactory);
CreditCardDataFactory.$inject=['$http','$q','MockDataService'];
function CreditCardDataFactory($http,$q,MockDataService){
var cache=null;
return{getAllCards:getAllCards};
function getAllCards(){
if(cache){
return $q.resolve(cache);
}
return MockDataService.getCreditCards().then(function(cards){
cache=cards;
return cards;
});
}
}
})();