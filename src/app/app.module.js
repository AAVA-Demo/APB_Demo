(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','creditCard.dashboard','creditCard.overview','creditCard.multiManagement','creditCard.insights']);
angular.module('creditCard.dashboard',[]);
angular.module('creditCard.overview',[]);
angular.module('creditCard.multiManagement',[]);
angular.module('creditCard.insights',[]);
})();