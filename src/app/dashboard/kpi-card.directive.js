(function(){
'use strict';
angular.module('creditCard.dashboard').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{icon:'@',label:'@',value:'@'},
template:'<div class="kpi-card"><div style="font-size:32px;">{{icon}}</div><h3>{{label}}</h3><div class="value">{{value}}</div></div>'
};
}]);
})();