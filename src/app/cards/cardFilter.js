(function(){
'use strict';
angular.module('creditCardApp')
.filter('cardMask',[function(){
return function(input){
if(!input)return'';
var str=input.toString();
return str.slice(-4);
};
}]);
})();