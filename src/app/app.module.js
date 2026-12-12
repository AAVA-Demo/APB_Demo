(function(){
'use strict';
angular.module('creditCardApp',[
'ngRoute',
'creditCard.dashboard',
'creditCard.analytics',
'creditCard.trends',
'creditCard.categoryAnalysis',
'creditCard.cardManagement'
]);
angular.module('creditCard.dashboard',[]);
angular.module('creditCard.analytics',[]);
angular.module('creditCard.trends',[]);
angular.module('creditCard.categoryAnalysis',[]);
angular.module('creditCard.cardManagement',[]);
})();