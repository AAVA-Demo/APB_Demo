(function(){
'use strict';
angular.module('creditCardApp').filter('cardNumberMask',[function(){
return function(input){
if(!input)return'';
var str=String(input);
if(str.length<=4)return str;
return'**** **** **** '+str.slice(-4);
};
}]);
})();