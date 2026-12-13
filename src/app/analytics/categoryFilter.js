(function(){
'use strict';
angular.module('creditCardApp')
.filter('categoryFormat',[function(){
return function(input){
if(!input)return'';
return input.replace(/&/g,'and');
};
}]);
})();