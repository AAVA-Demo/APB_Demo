(function(){
'use strict';
angular.module('creditCardApp').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{title:'@',value:'=',prefix:'@'},
template:'<div class="kpi-card"><h3>{{title}}</h3><div class="value">{{prefix}}{{value|number:0}}</div></div>'
};
}]);
})();