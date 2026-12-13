(function(){
'use strict';
angular.module('creditCardApp').directive('categoryChart',[function(){
return{
restrict:'E',
scope:{data:'=',onSelect:'&'},
template:'<canvas id="categoryChart" width="400" height="300"></canvas>',
link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(!newData||newData.length===0)return;
var labels=newData.map(function(d){return d.category;});
var values=newData.map(function(d){return d.totalSpent;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{
data:values,
backgroundColor:colors
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=labels[index];
if(scope.onSelect){
scope.onSelect({category:category});
scope.$apply();
}
}
},
legend:{position:'bottom'}
}
});
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();