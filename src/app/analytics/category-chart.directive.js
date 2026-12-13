(function(){
'use strict';
angular.module('creditCardApp').directive('categoryChart',[function(){
return{
restrict:'E',
scope:{categoryData:'='},
template:'<canvas id="categoryCanvas" width="400" height="200"></canvas>',
link:function(scope,element){
var chart=null;
scope.$watch('categoryData',function(newData){
if(newData&&newData.length>0){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
if(chart)chart.destroy();
var labels=newData.map(function(d){return d.categoryName;});
var data=newData.map(function(d){return d.totalAmount;});
chart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Category Spending',data:data,backgroundColor:'rgba(153,102,255,0.6)'}]},options:{responsive:true}});
}
});
}
};
}]);
})();